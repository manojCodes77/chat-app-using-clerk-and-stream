import { StreamChat } from "stream-chat"

// Define values.
const api_key = process.env.NEXT_PUBLIC_API_KEY!;
const api_secret = process.env.NEXT_PUBLIC_SECRET_KEY!;
const user_id = "john";

// Initialize a Server Client
const serverClient = StreamChat.getInstance(api_key, api_secret);
// Create User Token
const token = serverClient.createToken(user_id);