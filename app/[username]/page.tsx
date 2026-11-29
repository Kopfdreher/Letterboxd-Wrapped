import { Suspense } from 'react'
import { WrappedApp } from '@/components/WrappedApp'

interface UserPageProps {
  params: Promise<{ username: string }>
}

async function UserWrapped({ params }: UserPageProps) {
  const { username } = await params
  const decoded = decodeURIComponent(username)
  return <WrappedApp key={decoded} initialUsername={decoded} />
}

export default function UserPage({ params }: UserPageProps) {
  return (
    <Suspense fallback={<WrappedApp />}>
      <UserWrapped params={params} />
    </Suspense>
  )
}
