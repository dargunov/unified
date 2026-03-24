import { NextResponse } from "next/server"
import { getMorphoMarketPosition } from "@/lib/morpho"

export async function GET() {
  try {
    const data = await getMorphoMarketPosition()
    return NextResponse.json(data)
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch Morpho position"
    return NextResponse.json(
      {
        error: message,
      },
      { status: 500 }
    )
  }
}
