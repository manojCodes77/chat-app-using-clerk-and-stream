"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";
import { useUser } from "@clerk/nextjs";
import { StreamChat } from "stream-chat";
import {
  Chat,
  Channel,
  ChannelHeader,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";

import "stream-chat-react/dist/css/v2/index.css";

const App = ({ params }) => {
  const [channel, setChannel] = useState();
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { user: clerkUser, isLoaded, isSignedIn } = useUser();
  const router = useRouter();
  const slug = use(params);

  // Fetch Stream token and initialize client
  useEffect(() => {
    if (!isLoaded) return;
    
    if (!isSignedIn) {
      setError("Please sign in to access the forum");
      setLoading(false);
      return;
    }

    let chatClient = null;
    const initChat = async () => {
      try {
        // Fetch token from API
        const response = await fetch("/api/stream-token");
        
        if (!response.ok) {
          throw new Error("Failed to fetch Stream token");
        }
        
        const data = await response.json();
        
        // Initialize Stream Chat client
        chatClient = StreamChat.getInstance(data.apiKey);
        
        // Connect user
        await chatClient.connectUser(
          {
            id: data.userId,
            name: data.userName,
            image: data.userImage,
          },
          data.token
        );
        
        setClient(chatClient);
        setLoading(false);
      } catch (err) {
        console.error("Error initializing chat:", err);
        setError(err.message || "Failed to initialize chat");
        setLoading(false);
      }
    };

    initChat();

    // Cleanup
    return () => {
      if (chatClient) {
        chatClient.disconnectUser().catch(console.error);
      }
    };
  }, [isLoaded, isSignedIn]);

  useEffect(() => {
    if (!client) return;

    let mounted = true;
    const setup = async () => {
      try {
        const ch = client.channel("messaging", slug.slug, {
          image: "https://getstream.io/random_png/?name=forum",
          name: `Forum: ${slug.slug}`,
        });

        // Ensure the channel is watched/initialized before rendering
        if (typeof ch.watch === "function") {
          await ch.watch();
        }

        if (mounted) setChannel(ch);
      } catch (err) {
        console.error("Error creating/watching channel:", err);
        setError("Failed to load forum channel");
      }
    };

    setup();

    return () => {
      mounted = false;
      setChannel(undefined);
    };
  }, [client, slug.slug]);

  // Loading state
  if (!isLoaded || loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-lg text-muted-foreground">Loading forum...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="mb-4 text-red-500 text-5xl">⚠️</div>
          <h2 className="text-2xl font-bold mb-2">Error</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            onClick={() => router.push("/forums")}
            className="btn bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2"
          >
            Back to Forums
          </button>
        </div>
      </div>
    );
  }

  // Not signed in
  if (!isSignedIn) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="mb-4 text-yellow-500 text-5xl">🔒</div>
          <h2 className="text-2xl font-bold mb-2">Sign In Required</h2>
          <p className="text-muted-foreground mb-4">
            Please sign in to access the forum
          </p>
          <button
            onClick={() => router.push("/forums")}
            className="btn bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2"
          >
            Back to Forums
          </button>
        </div>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-lg text-muted-foreground">Setting up client & connection...</p>
        </div>
      </div>
    );
  }

  // Show a loading state until the channel is ready
  if (!channel) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-lg text-muted-foreground">Creating channel…</p>
        </div>
      </div>
    );
  }

  return (
    <Chat client={client}>
      <Channel channel={channel}>
        <Window>
          <ChannelHeader />
          <MessageList />
          <MessageInput />
        </Window>
        <Thread />
      </Channel>
    </Chat>
  );
};

export default App;
