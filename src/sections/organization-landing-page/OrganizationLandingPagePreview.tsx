import data from '@/../product/sections/organization-landing-page/data.json'
import { OrganizationLandingPage } from './components/OrganizationLandingPage'

export default function OrganizationLandingPagePreview() {
  return (
    <OrganizationLandingPage
      organization={data.organization}
      events={data.events}
      onEventClick={(eventId) => console.log('Navigate to event:', eventId)}
    />
  )
}
