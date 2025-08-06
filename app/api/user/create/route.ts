import { NextRequest, NextResponse } from "next/server"
import axios from "axios"

export async function POST(request: NextRequest) {
  try {

    console.log('Request received')
    const body = await request.json()
    const { userData } = body


    // Step 1: Get fresh access token (expires in 1 hour)
    const tokenFormData = new URLSearchParams()
    tokenFormData.append("grant_type", "client_credentials")
    tokenFormData.append("client_id", process.env.OAUTH_CLIENT_ID!)
    tokenFormData.append("client_secret", process.env.OAUTH_CLIENT_SECRET!)

    const tokenResponse = await axios.post(
      `${process.env.AUTH_API_URL}/oauth2/token`,
      tokenFormData.toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    )

    const token = tokenResponse.data.access_token
    
    // Step 2: Create user
    const createUserResponse = await axios.post(
      `${process.env.GRAPH_API_URL}/activityid/v1/user/create`,
      userData,
      {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
          "Accept": "application/json",
          "From": process.env.ENTRYPOINT_ID!,
          "Accept-Language": "en",
        },
      }
    )

    console.log('User created successfully')

    return NextResponse.json({
      success: true,
      message: "User created successfully",
      userCreated: createUserResponse.data
    })

  } catch (error) {
    console.error("Registration error:", error)
    
    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(
        { error: "Registration failed", details: error.response.data },
        { status: error.response.status }
      )
    }
    
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}