import data from '@/../product/sections/eventflow-landing-page/data.json'
import { EventFlowLandingPage } from './components/EventFlowLandingPage'

export default function EventFlowLandingPagePreview() {
  return (
    <EventFlowLandingPage
      hero={data.hero}
      navLinks={data.navLinks}
      features={data.features}
      steps={data.steps}
      testimonials={data.testimonials}
      pricing={data.pricing}
      faqItems={data.faqItems}
      footerCta={data.footerCta}
      onLogin={() => console.log('Navigate to login')}
      onGetStarted={() => console.log('Navigate to onboarding')}
      onSecondaryCta={() => {
        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
        console.log('Scroll to How It Works')
      }}
    />
  )
}
