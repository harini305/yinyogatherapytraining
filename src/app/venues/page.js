import Link from 'next/link';
import VenueExplorer from '@/components/VenueExplorer';

export const metadata = {
  title: 'Yoga Teacher Training Venues',
  description: 'Our Yin Yoga Therapy® training venues: Nalanda Retreat Goa, Garden Villas Bali, Amrtasiddhi Ayurveda Hub Ubud, The Sanctuary Koh Phangan and KSL Resort Sri Lanka.',
};

export default function Venues() {
  return (
    <>
      <section className="sec band" data-bg="maroon" aria-labelledby="v-title">
        <div className="wrap band-inner">
          <div>
            <h1 id="v-title" data-reveal>Our beautiful locations</h1>
            <p className="lead" data-reveal>Our venues are selected with two things in mind: learning and nature immersion.</p>
          </div>
          <Link href="/trainings" prefetch={false} className="btn btn-coral" data-reveal>See all dates</Link>
        </div>
      </section>
      <VenueExplorer />
    </>
  );
}
