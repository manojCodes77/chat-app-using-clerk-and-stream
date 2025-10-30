"use client"
// import { use } from 'react'
// import { useRouter } from 'next/navigation'

import { Channel, ChannelHeader, Chat, MessageInput, MessageList, Thread, useCreateChatClient, Window } from 'stream-chat-react';

// your Stream app information
const apiKey = 'dz5f4d5kzrue';
const userId = 'sweet-sunset-6';
const userName = 'sweet';
const userToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoic3dlZXQtc3Vuc2V0LTYiLCJleHAiOjE3NjE4Mjg5MTR9.1FYBYGkuX8N42WVXCbQuDFaBNuAhU3XBbG5QPkt4KjY';

// export default function Page({ params }: { params: Promise<{ slug: string }> }) {
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const client = useCreateChatClient({
    apiKey,
    tokenOrProvider: userToken,
    userData: { id: userId, name: userName },
  });

  if (!client) return <div>Setting up client & connection...</div>;

  // create a channel instance from the client and pass that to the Channel component
  const chatChannel = client.channel('messaging', 'general');

  return (
    <Chat client={client}>
      <Channel channel={chatChannel}>
        <Window>
          <ChannelHeader />
          <MessageList />
          <MessageInput />
        </Window>
        <Thread />
      </Channel>
    </Chat>
  );
  // const router = useRouter()
  // const { slug } = use(params)

  // console.log('Slug value:', slug)
  // console.log('Router:', router)

  // return (
  //   <div className="container mx-auto px-4 py-8">
  //     <h1 className="text-2xl font-bold">Post Slug: {slug}</h1>
  //     <p>You can now use the slug value to fetch data or display content</p>
  //   </div>
  // )
};