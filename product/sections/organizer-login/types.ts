export type FeatureIcon = 'calendar' | 'map-pin' | 'bar-chart'

export interface FeatureHighlight {
  icon: FeatureIcon
  title: string
  description: string
}

export interface LoginStates {
  idle: { buttonLabel: string }
  loading: { buttonLabel: string }
  error: { message: string }
}

export interface OrganizerLoginData {
  tagline: string
  description: string
  features: FeatureHighlight[]
  organizerNotice: string
  states: LoginStates
}

export interface OrganizerLoginProps {
  data: OrganizerLoginData
  isLoading?: boolean
  error?: string | null
  /** Called when the user clicks "Continue with Google" */
  onGoogleSignIn?: () => void
}
