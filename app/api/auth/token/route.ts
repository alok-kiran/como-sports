import { NextRequest, NextResponse } from "next/server"
import axios from "axios"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { grant_type, client_id, client_secret } = body

    const formData = new URLSearchParams()
    formData.append("grant_type", grant_type)
    formData.append("client_id", client_id)
    formData.append("client_secret", client_secret)

    const response = await axios.post(
      `${process.env.AUTH_API_URL}/oauth2/token`,
      formData.toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    )

    return NextResponse.json(response.data)
  } catch (error) {
    console.error("Token error:", error)
    
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(
        { error: "Failed to get access token", details: error.response.data },
        { status: error.response.status }
      )
    }
    
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}