import { useState } from 'react'
import data from '@/../product/sections/organizer-login/data.json'
import { OrganizerLogin } from './components/OrganizerLogin'

export default function OrganizerLoginPreview() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGoogleSignIn = () => {
    setError(null)
    setIsLoading(true)
    // Simulate OAuth redirect delay, then toggle error for preview
    setTimeout(() => {
      setIsLoading(false)
      setError(data.states.error.message)
    }, 1500)
  }

  return (
    <OrganizerLogin
      data={data}
      isLoading={isLoading}
      error={error}
      onGoogleSignIn={handleGoogleSignIn}
    />
  )
}
