import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Resort from '@/components/Resort';
import Rooms from '@/components/Rooms';
import Dining from '@/components/Dining';
import Wellness from '@/components/Wellness';
import Activities from '@/components/Activities';
import Plan from '@/components/Plan';
import Footer from '@/components/Footer';
import Motion from '@/components/Motion';
export default function Home() {
  return <><a className="skip" href="#resort">Skip to content</a><Header /><main><Hero /><Resort /><Rooms /><Dining /><Wellness /><Activities /><Plan /></main><Footer /><Motion /></>;
}
