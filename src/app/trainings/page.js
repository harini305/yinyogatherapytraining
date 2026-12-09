import Link from 'next/link';
import TrainingFinder from '@/components/TrainingFinder';
import CurriculumTabs from '@/components/CurriculumTabs';
import Img, { Photo } from '@/components/Img';
import { ONLINE } from '@/data';

export const metadata = {
  title: 'Yin Yoga Teacher Training Dates',
  description: 'All Yin Yoga Therapy® teacher training dates for 2027: 65, 100 and 200 hour Yoga Alliance programs in Goa, Bali, Koh Phangan and Sri Lanka.',
};

export default function Trainings() {
  return (
    <>
      <section className="sec band" data-bg="maroon" aria-labelledby="tt-title">
        <div className="wrap band-inner">
          <div>
            <h1 id="tt-title" data-reveal>Yin Yoga Teacher Training</h1>
            <p className="lead" data-reveal>Choose a length, a focus and a venue to see every upcoming date.</p>
          </div>
          <Link href="/contact" prefetch={false} className="btn btn-coral" data-reveal>Ask which program suits you</Link>
        </div>
      </section>

      <section className="sec" data-bg="blush" aria-label="Training dates">
        <div className="wrap">
          <TrainingFinder />
        </div>
      </section>

      <section className="sec" data-bg="peach" aria-labelledby="learn">
        <div className="wrap">
          <div className="split-head">
            <h2 id="learn" data-reveal>What you will learn</h2>
            <p className="split-head-side" data-reveal>
              The 200-hour Yin Yoga Therapy® curriculum: Yin healing, Daoist elements, meridians, acu points, mindfulness and yoga foundation.
            </p>
          </div>
          <div data-reveal><CurriculumTabs /></div>
        </div>
      </section>

      <section className="sec fit-footer compare-sec" data-bg="blush" aria-labelledby="which">
        <div className="wrap compare">
          <div className="compare-head">
            <h2 id="which" data-reveal>100 or 200 hours?</h2>
            <p data-reveal>If time and resources allow, we recommend the full three-week immersion to everyone.</p>
          </div>
          <div className="compare-cols">
            <article className="compare-card" data-reveal>
              <h3>100-Hour Yin Yoga Therapy Immersion</h3>
              <p className="compare-sub">2 weeks in person</p>
              <p>An ideal deep dive into the Yin approach for those with previous yoga education, teaching experience, or limited time. Explore the foundations of Yin Yoga Therapy and receive a Yoga Alliance Continuing Education (YACEP) certificate.</p>
            </article>
            <article className="compare-card is-rec" data-reveal>
              <h3>200-Hour Foundational Teacher Training</h3>
              <p className="compare-sub">3 weeks in person + 40 hours online</p>
              <p>Our complete foundational teacher education for those beginning their yoga teaching journey. Upon successful completion, you qualify to apply for your first Yoga Alliance RYT 200 registration.</p>
              <p className="compare-note">{ONLINE[0]}</p>
            </article>
          </div>
          <div className="compare-strip" data-reveal>
            <Photo name="group-banner" alt="A graduating group holding the Yin Yoga Therapy Training banner in Bali" sizes="30vw" />
            <Photo name="forest-class" alt="A class seated in the forest during teacher training" sizes="30vw" />
            <div className="compare-badges">
              <Img name="ya-badges" alt="Yoga Alliance RYS 200, RYS 300, RYT 500 and YACEP badges" sizes="320px" />
              <p>Already a Yoga Alliance RYT? Join the complete three-week in-person training without the additional 40 online hours and enjoy a €200 discount.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
