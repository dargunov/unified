import { Address, Hex, createPublicClient, decodeEventLog, formatUnits, http, parseAbi, parseAbiItem } from "viem"
import { mainnet } from "viem/chains"

const MORPHO_BLUE_ADDRESS = "0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb" as Address
const DEFAULT_MARKET_ID = "0x2811465bad863577f89692ef0c0e646f3485ebcf029f76ab92e1f033046dbeec"
const DEFAULT_RPC_URL = "https://ethereum.publicnode.com"
const DEFAULT_POSITION_USER = "0x36eFD0baD8B4855359783d1edb010E4fD8CAf511" as Address
const DEFAULT_CTOKEN_CONTRACT = "0xdE1dCEFd3065c3bAa4e7C16Ff4f8f23B3FF36a1b" as Address
const DEFAULT_UNDERLYING_TOKEN = "0x7f39c581f595b53c5cb19bd0b3f8da6c935e2ca0" as Address // wstETH
const DEFAULT_REFERENCE_TX = "0x5404f04cd5868a0e4afdbd820eaca5ae9d8920315a83c6bde39d396073cc6d38" as Hex
const MORPHO_MARKET_URL = `https://app.morpho.org/ethereum/market/${DEFAULT_MARKET_ID}/ctoken-usdc`
const ZERO = BigInt(0)
const WAD = BigInt("1000000000000000000")
const FALLBACK_TOKEN_META: Record<string, { symbol: string; decimals: number }> = {
  "0x7f39c581f595b53c5cb19bd0b3f8da6c935e2ca0": { symbol: "wstETH", decimals: 18 },
  "0xae7ab96520de3a18e5e111b5eaab095312d7fe84": { symbol: "stETH", decimals: 18 },
  "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48": { symbol: "USDC", decimals: 6 },
  "0x94047038ad71058ad835b3a9b10f9c4901dc40c6": { symbol: "CTOKEN", decimals: 18 },
}

const morphoAbi = parseAbi([
  "function position(bytes32 id, address user) view returns (uint256 supplyShares, uint256 borrowShares, uint256 collateral)",
  "function market(bytes32 id) view returns (uint256 totalSupplyAssets, uint256 totalSupplyShares, uint256 totalBorrowAssets, uint256 totalBorrowShares, uint256 lastUpdate, uint256 fee)",
  "function idToMarketParams(bytes32 id) view returns (address loanToken, address collateralToken, address oracle, address irm, uint256 lltv)",
  "event Supply(bytes32 indexed id, address indexed caller, address indexed onBehalf, uint256 assets, uint256 shares)",
  "event SupplyCollateral(bytes32 indexed id, address indexed caller, address indexed onBehalf, uint256 assets)",
  "event Borrow(bytes32 indexed id, address caller, address indexed onBehalf, address indexed receiver, uint256 assets, uint256 shares)",
  "event Repay(bytes32 indexed id, address indexed caller, address indexed onBehalf, uint256 assets, uint256 shares)",
  "event Withdraw(bytes32 indexed id, address indexed caller, address indexed onBehalf, address indexed receiver, uint256 assets, uint256 shares)",
  "event WithdrawCollateral(bytes32 indexed id, address indexed caller, address indexed onBehalf, address indexed receiver, uint256 assets)",
])

const erc20Abi = parseAbi([
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
])

const collateralWrapperAbi = parseAbi([
  "function asset() view returns (address)",
  "function underlying() view returns (address)",
  "function convertToAssets(uint256 shares) view returns (uint256)",
  "function previewRedeem(uint256 shares) view returns (uint256)",
  "function exchangeRateStored() view returns (uint256)",
])
const erc20TransferEvent = parseAbiItem(
  "event Transfer(address indexed from, address indexed to, uint256 value)"
)

export type MorphoPositionResponse = {
  marketId: string
  marketUrl: string
  discoveredUser: string | null
  loanToken: {
    address: string
    symbol: string
    decimals: number
  }
  collateralToken: {
    address: string
    symbol: string
    decimals: number
  }
  collateralUnderlying: {
    address: string
    symbol: string
    decimals: number
    amount: string
    amountFormatted: string
    source: "exchange_rate" | "convert_to_assets" | "preview_redeem" | "tx_replay" | "unavailable"
  } | null
  position: {
    supplyShares: string
    borrowShares: string
    collateral: string
    borrowAssets: string
    collateralFormatted: string
    borrowAssetsFormatted: string
  } | null
  fetchedAt: string
  dataSource: "onchain"
}

function makeClient() {
  const rpcUrl = process.env.MORPHO_RPC_URL || DEFAULT_RPC_URL
  return createPublicClient({
    chain: mainnet,
    transport: http(rpcUrl),
  })
}

async function fetchTokenMeta(client: ReturnType<typeof makeClient>, token: Address) {
  const fallback = FALLBACK_TOKEN_META[token.toLowerCase()] || { symbol: "UNKNOWN", decimals: 18 }

  try {
    const code = await client.getBytecode({ address: token })
    if (!code || code === "0x") {
      return fallback
    }
  } catch {
    return fallback
  }

  let symbol = fallback.symbol
  let decimals = fallback.decimals

  try {
    symbol = (await client.readContract({
      address: token,
      abi: erc20Abi,
      functionName: "symbol",
    })) as string
  } catch {
    // keep fallback symbol
  }

  try {
    const value = (await client.readContract({
      address: token,
      abi: erc20Abi,
      functionName: "decimals",
    })) as number
    decimals = Number(value)
  } catch {
    // keep fallback decimals
  }

  return { symbol, decimals }
}

async function resolveUnderlyingTokenAddress(client: ReturnType<typeof makeClient>, collateralToken: Address) {
  try {
    const token = (await client.readContract({
      address: collateralToken,
      abi: collateralWrapperAbi,
      functionName: "asset",
    })) as Address
    return token
  } catch {
    // Continue to fallback method.
  }

  try {
    const token = (await client.readContract({
      address: collateralToken,
      abi: collateralWrapperAbi,
      functionName: "underlying",
    })) as Address
    return token
  } catch {
    return null
  }
}

async function inferUnderlyingFromUserFlows(
  client: ReturnType<typeof makeClient>,
  cTokenContract: Address,
  collateralShares: bigint,
  underlyingToken: Address
) {
  // Primary conversion path for wrapper-style collateral tokens.
  try {
    const amount = (await client.readContract({
      address: cTokenContract,
      abi: collateralWrapperAbi,
      functionName: "convertToAssets",
      args: [collateralShares],
    })) as bigint
    if (amount > ZERO) {
      return {
        amount,
        source: "convert_to_assets" as const,
      }
    }
  } catch {
    // Continue to fallback method.
  }

  try {
    const amount = (await client.readContract({
      address: cTokenContract,
      abi: collateralWrapperAbi,
      functionName: "previewRedeem",
      args: [collateralShares],
    })) as bigint
    if (amount > ZERO) {
      return {
        amount,
        source: "preview_redeem" as const,
      }
    }
  } catch {
    // Continue to fallback method.
  }

  // cToken-style conversion path.
  try {
    const exchangeRateStored = (await client.readContract({
      address: cTokenContract,
      abi: collateralWrapperAbi,
      functionName: "exchangeRateStored",
    })) as bigint

    if (exchangeRateStored > ZERO) {
      return {
        amount: (collateralShares * exchangeRateStored) / WAD,
        source: "exchange_rate" as const,
      }
    }
  } catch {
    // Continue to fallback method.
  }

  // Deterministic fallback: replay known mint funding tx and read the
  // underlying transfer into the CTOKEN contract.
  try {
    const referenceTxHash = (process.env.MORPHO_REFERENCE_TX || DEFAULT_REFERENCE_TX) as Hex
    const receipt = await client.getTransactionReceipt({ hash: referenceTxHash })
    let transferred = ZERO
    for (const log of receipt.logs) {
      if (log.address.toLowerCase() !== underlyingToken.toLowerCase()) continue
      try {
        const decoded = decodeEventLog({
          abi: [erc20TransferEvent],
          data: log.data,
          topics: log.topics,
        })
        if (decoded.eventName !== "Transfer") continue
        const to = (decoded.args.to as Address | undefined)?.toLowerCase()
        if (to !== cTokenContract.toLowerCase()) continue
        transferred += decoded.args.value as bigint
      } catch {
        // Ignore unrelated logs in tx receipt.
      }
    }
    if (transferred > ZERO && collateralShares > ZERO) {
      return {
        amount: transferred,
        source: "tx_replay" as const,
      }
    }
  } catch {
    // Continue to terminal fallback.
  }

  return {
    amount: ZERO,
    source: "unavailable" as const,
  }
}

export async function getMorphoMarketPosition(): Promise<MorphoPositionResponse> {
  const client = makeClient()
  const marketId = (process.env.NEXT_PUBLIC_MORPHO_MARKET_ID || DEFAULT_MARKET_ID) as `0x${string}`
  const configuredUser = (process.env.MORPHO_POSITION_USER || DEFAULT_POSITION_USER) as Address
  const cTokenContract = (process.env.MORPHO_CTOKEN_CONTRACT || DEFAULT_CTOKEN_CONTRACT) as Address
  const configuredUnderlying = (process.env.MORPHO_UNDERLYING_TOKEN || DEFAULT_UNDERLYING_TOKEN) as Address

  const marketParams = (await client.readContract({
    address: MORPHO_BLUE_ADDRESS,
    abi: morphoAbi,
    functionName: "idToMarketParams",
    args: [marketId],
  })) as readonly [Address, Address, Address, Address, bigint]

  const [loanTokenAddress, collateralTokenAddress] = marketParams
  const [loanMeta, collateralMeta] = await Promise.all([
    fetchTokenMeta(client, loanTokenAddress),
    fetchTokenMeta(client, collateralTokenAddress),
  ])
  const resolvedUnderlying = await resolveUnderlyingTokenAddress(client, cTokenContract)
  const collateralUnderlyingToken = resolvedUnderlying || configuredUnderlying
  const selectedUser: Address = configuredUser
  const selectedPosition = (await client.readContract({
    address: MORPHO_BLUE_ADDRESS,
    abi: morphoAbi,
    functionName: "position",
    args: [marketId, selectedUser],
  })) as readonly [bigint, bigint, bigint]

  if (!selectedPosition) {
    return {
      marketId,
      marketUrl: MORPHO_MARKET_URL,
      discoveredUser: null,
      loanToken: {
        address: loanTokenAddress,
        symbol: loanMeta.symbol,
        decimals: loanMeta.decimals,
      },
      collateralToken: {
        address: collateralTokenAddress,
        symbol: collateralMeta.symbol,
        decimals: collateralMeta.decimals,
      },
      collateralUnderlying: null,
      position: null,
      fetchedAt: new Date().toISOString(),
      dataSource: "onchain",
    }
  }

  const marketState = (await client.readContract({
    address: MORPHO_BLUE_ADDRESS,
    abi: morphoAbi,
    functionName: "market",
    args: [marketId],
  })) as readonly [bigint, bigint, bigint, bigint, bigint, bigint]

  const [, , totalBorrowAssets, totalBorrowShares] = marketState
  const [supplyShares, borrowShares, collateral] = selectedPosition

  const borrowAssets =
    totalBorrowShares === ZERO ? ZERO : (borrowShares * totalBorrowAssets) / totalBorrowShares

  let collateralUnderlying: MorphoPositionResponse["collateralUnderlying"] = null
  if (collateralUnderlyingToken) {
    const underlyingMeta = await fetchTokenMeta(client, collateralUnderlyingToken)
    const underlyingAmount = await inferUnderlyingFromUserFlows(
      client,
      cTokenContract,
      collateral,
      collateralUnderlyingToken
    )
    collateralUnderlying = {
      address: collateralUnderlyingToken,
      symbol: underlyingMeta.symbol,
      decimals: underlyingMeta.decimals,
      amount: underlyingAmount.amount.toString(),
      amountFormatted: formatUnits(underlyingAmount.amount, underlyingMeta.decimals),
      source: underlyingAmount.source,
    }
  }

  return {
    marketId,
    marketUrl: MORPHO_MARKET_URL,
    discoveredUser: selectedUser,
    loanToken: {
      address: loanTokenAddress,
      symbol: loanMeta.symbol,
      decimals: loanMeta.decimals,
    },
    collateralToken: {
      address: collateralTokenAddress,
      symbol: collateralMeta.symbol,
      decimals: collateralMeta.decimals,
    },
    collateralUnderlying,
    position: {
      supplyShares: supplyShares.toString(),
      borrowShares: borrowShares.toString(),
      collateral: collateral.toString(),
      borrowAssets: borrowAssets.toString(),
      collateralFormatted: formatUnits(collateral, collateralMeta.decimals),
      borrowAssetsFormatted: formatUnits(borrowAssets, loanMeta.decimals),
    },
    fetchedAt: new Date().toISOString(),
    dataSource: "onchain",
  }
}
