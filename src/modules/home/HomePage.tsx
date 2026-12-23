import { RollingLine } from 'src/core/components/RollingLine'
import { OrderSection } from 'src/modules/order/OrderSection'
import { AboutSection } from './AboutSection'
import { HeroSection } from './HeroSection'
import { MenuSection } from './MenuSection'
import { ReviewsSection } from './ReviewsSection'
import { VisitSection } from './VisitSection'

export const HomePage = () => (
  <>
    <HeroSection />
    <RollingLine />
    <MenuSection />
    <AboutSection />
    <ReviewsSection />
    <RollingLine reversed />
    <VisitSection />
    <OrderSection />
  </>
)
