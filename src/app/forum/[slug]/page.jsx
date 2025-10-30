"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect, use } from "react";
// import type { User, Channel as StreamChannel } from "stream-chat";
// import type { ChannelData } from "stream-chat";
import {
  useCreateChatClient,
  Chat,
  Channel,
  ChannelHeader,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";

import "stream-chat-react/dist/css/v2/index.css";

const apiKey = "dz5f4d5kzrue";
const userId = "sweet-sunset-6";
const userName = "sweet";
const userToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoic3dlZXQtc3Vuc2V0LTYiLCJleHAiOjE3NjE4Mjg5MTR9.1FYBYGkuX8N42WVXCbQuDFaBNuAhU3XBbG5QPkt4KjY";

const user = {
  id: userId,
  name: userName,
  image: `https://getstream.io/random_png/?name=${userName}`,
};

// type MyChannelData = ChannelData & {
//   image?: string;
//   name?: string;
//   // add any other custom metadata fields you want here
// };

const App = ({params}) => {
  const [channel, setChannel] = useState();
  const client = useCreateChatClient({
    apiKey,
    tokenOrProvider: userToken,
    userData: user,
  });

  const router = useRouter();
  const slug = use(params);

  useEffect(() => {
    if (!client) return;

    let mounted = true;
    const setup = async () => {
      try {
        const ch = client.channel("messaging", slug.slug, {
          image: "https://getstream.io/random_png/?name=react",
          name: "Talk about React",
          members: [userId],
        });

        // Ensure the channel is watched/initialized before rendering
        // (some SDK versions / patterns require calling watch())
        if (typeof ch.watch === "function") {
          await ch.watch();
        }

        if (mounted) setChannel(ch);
      } catch (err) {
        console.error("Error creating/watching channel:", err);
      }
    };

    setup();

    return () => {
      mounted = false;
      setChannel(undefined);
      // Attempt to clean up client connection if needed.
      // Depending on your SDK version/hook, this might be handled automatically.
      if (client && typeof (client ).disconnectUser === "function") {
        (client ).disconnectUser().catch(() => {});
      } else if (client && typeof (client ).disconnect === "function") {
        (client ).disconnect().catch(() => {});
      }
    };
  }, [client]);

  if (!client) return <div>Setting up client & connection...</div>;

  // Show a loading state until the channel is ready
  if (!channel) return <div>Creating channel…</div>;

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
