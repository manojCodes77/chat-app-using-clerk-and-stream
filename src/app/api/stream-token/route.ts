import { StreamChat } from "stream-chat";
import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Get the authenticated user from Clerk
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Get full user details from Clerk
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Initialize Stream Chat server client
    const apiKey = process.env.NEXT_PUBLIC_API_KEY!;
    const apiSecret = process.env.NEXT_PUBLIC_SECRET_KEY!;
    
    if (!apiKey || !apiSecret) {
      return NextResponse.json(
        { error: "Stream API credentials not configured" },
        { status: 500 }
      );
    }

    const serverClient = StreamChat.getInstance(apiKey, apiSecret);

    // Create a Stream Chat token for this user
    const token = serverClient.createToken(userId);

    // Return user data and token
    return NextResponse.json({
      token,
      userId,
      userName: user.firstName || user.username || "User",
      userImage: user.imageUrl || `https://getstream.io/random_png/?name=${user.firstName || userId}`,
      apiKey,
    });
  } catch (error) {
    console.error("Error generating Stream token:", error);
    return NextResponse.json(
      { error: "Failed to generate token" },
      { status: 500 }
    );
  }
}
