"use client"
import { use } from 'react'
import { useRouter } from 'next/navigation'
 
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  const router = useRouter()
  const { slug } = use(params)
  
  console.log('Slug value:', slug)
  console.log('Router:', router)
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Post Slug: {slug}</h1>
      <p>You can now use the slug value to fetch data or display content</p>
    </div>
  )
}