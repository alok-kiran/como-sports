import { NextRequest, NextResponse } from "next/server"
import axios from "axios"

export async function POST(request: NextRequest) {
    try {

        console.log('Request received')
        const body = await request.json()
        console.log('Body: in connect', JSON.stringify(body, null, 2))

        return NextResponse.json({ message: "User created" }, { status: 200 })

    } catch (error) {
    
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        )
    }
}