import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "TOKEN BROW",
    symbol: "BROW",
    description: "My custom token",
    image:
      "https://appsha-bucket.s3.us-east-1.amazonaws.com/1784373637175-cropped.jpg",
  });
}
