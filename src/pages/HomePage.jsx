import Hero from '../sections/Hero';
import Snapshot from '../sections/Snapshot';
import Overview from '../sections/Overview';
import CommitteesSection from '../sections/CommitteesSection';
import Timeline from '../sections/Timeline';
import SecretariatSection from '../sections/SecretariatSection';
import FAQSection from '../sections/FAQSection';
import Resources from '../sections/Resources';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Snapshot />
      <Overview />
      <CommitteesSection />
      <Timeline />
      <SecretariatSection />
      <Resources />
      <FAQSection />
    </>
  );
}
