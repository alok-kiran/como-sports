import { NextRequest, NextResponse } from "next/server"
import axios from "axios"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, rememberMe } = body

    // First, get a fresh access token (expires in 1 hour)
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

    const tokenData = tokenResponse.data

    // Create the signin payload as per your curl example
    const signinPayload = {
      actor: {
        id: process.env.APP_ID!,
        objectType: "application"
      },
      verb: "access",
      object: {
        objectType: "user",
        password: password,
        ids: {
          email: {
            objectType: "user_id",
            value: email
          }
        }
      },
      source: {
        id: "mobile",
        objectType: "device"
      }
    }

    // Use the correct signin endpoint
    const signinResponse = await axios.post(
      `${process.env.GRAPH_API_URL}/activityid/v1/user/access`,
      signinPayload,
      {
        headers: {
          "Authorization": `Bearer ${tokenData.access_token}`,
          "Content-Type": "application/json",
          "Accept": "application/json",
          "From": process.env.ENTRYPOINT_ID!,
          "Accept-Language": "en",
        },
      }
    )

    // Return success response with token and user data
    return NextResponse.json({
      success: true,
      token: tokenData.access_token,
      user: signinResponse.data,
      message: "Successfully signed in"
    })

  } catch (error) {
    console.error("Signin error:", error)
    
    if (axios.isAxiosError(error) && error.response) {
      if (error.response.status === 401) {
        return NextResponse.json(
          { error: "Invalid email or password" },
          { status: 401 }
        )
      }
      
      if (error.response.status === 503) {
        return NextResponse.json(
          { error: "Authentication service unavailable" },
          { status: 503 }
        )
      }
      
      return NextResponse.json(
        { error: "Sign in failed", details: error.response.data },
        { status: error.response.status }
      )
    }
    
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}