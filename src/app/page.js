import Link from 'next/link';
import Hero from '@/components/Hero';
import Img, { Photo } from '@/components/Img';
import UpcomingRows from '@/components/UpcomingRows';
import FocusRail from '@/components/FocusRail';
import Reviews from '@/components/Reviews';
import { HOME, VENUES } from '@/data';

const PLACE_LABEL = { nalanda: 'Goa, India', 'garden-villas': 'Central Bali', amrtasiddhi: 'Ubud, Bali', sanctuary: 'Koh Phangan, Thailand', ksl: 'Kalpitiya, Sri Lanka' };
const p = (h) => HOME[h].filter((b) => b.p).map((b) => b.p);

export default function Home() {
  const yin = p('Yin is In');
  const what = p('What is Yin Yoga?');
  return (
    <>
      <Hero />

      {/* Yin is In: Yin and Yang as two halves, joined by the logo's yin-yang seal */}
      <section className="sec yin" data-bg="blush" aria-labelledby="yin-in">
        <div className="wrap">
          <div className="yin-head">
            <div className="yin-head-main" data-reveal>
              <h2 id="yin-in">Yin is In</h2>
              <p className="lead">{what[0].split('. ')[0]}.</p>
            </div>
            <div className="yin-head-text" data-reveal>
              <p>{yin[0]}</p>
              <Link href="/about" prefetch={false} className="btn btn-maroon">Explore our unique approach</Link>
            </div>
          </div>
          <div className="yin-pair">
            <figure className="yin-half" data-reveal>
              <Photo name="sea-meditation" alt="A teacher meditating on the rocks by the sea" sizes="(min-width: 900px) 46vw, 100vw" className="hover-zoom" />
              <figcaption>
                <span className="yin-word">Yin</span>
                <span>invites stillness, cooling and introspection.</span>
              </figcaption>
            </figure>
            <figure className="yin-half is-yang" data-reveal>
              <Photo name="hands-circle" alt="Students joining hands in a circle on the beach" sizes="(min-width: 900px) 46vw, 100vw" className="hover-zoom" />
              <figcaption>
                <span className="yin-word">Yang</span>
                <span>represents movement, rhythm and heat.</span>
              </figcaption>
            </figure>
            <div className="yin-seal" aria-hidden="true"><Img name="logo-mark" alt="" sizes="96px" /></div>
          </div>
        </div>
      </section>

      {/* Upcoming programs with hover photo swap */}
      <section className="sec" data-bg="peach" aria-labelledby="upcoming">
        <div className="wrap">
          <div className="split-head">
            <h2 id="upcoming" data-reveal>Upcoming Teacher Training Programs</h2>
            <div className="split-head-side" data-reveal>
              <p>{p('Yin Yoga Teacher Training Yoga Alliance Courses')[1]}</p>
              <Link href="/trainings" prefetch={false} className="btn btn-maroon">View all programs</Link>
            </div>
          </div>
          <UpcomingRows />
        </div>
      </section>

      {/* Focus areas rail */}
      {/* Stable wrapper: GSAP pins the section inside it, so React can always unmount cleanly */}
      <div className="pin-wrap">
        <section className="sec" data-bg="blush" aria-labelledby="dimensions">
          <div className="wrap">
            <div className="split-head">
              <h2 id="dimensions" data-reveal>Explore the Many Dimensions of Yin Yoga Therapy®</h2>
              <p className="split-head-side" data-reveal>
                Each of these approaches offers a different doorway into the world of Yin. Some invite you to work with energy, others with sound, breath, touch or stillness.
              </p>
            </div>
          </div>
          <div className="wrap rail-wrap">
            <FocusRail />
          </div>
        </section>
      </div>

      {/* Venues: reveal panels */}
      <section className="sec venues-band" data-bg="maroon" aria-labelledby="locations">
        <div className="wrap">
          <div className="split-head head-filled">
            <div className="head-main" data-reveal>
              <h2 id="locations">Yoga Teacher Training in beautiful locations</h2>
              <ul className="place-pills" aria-label="Our venues">
                {VENUES.map((v) => (
                  <li key={v.key}><Link href={`/venues?v=${v.key}`} prefetch={false}>{PLACE_LABEL[v.key]}</Link></li>
                ))}
              </ul>
            </div>
            <div className="split-head-side" data-reveal>
              <p>Our Yin Yoga Therapy® teacher trainings take place in inspiring locations across Asia. Each location offers its own atmosphere and opportunities for learning, reflection and connection.</p>
              <Link href="/venues" prefetch={false} className="btn btn-coral">See all locations</Link>
            </div>
          </div>
          <ul className="panels" data-reveal>
            {VENUES.map((v) => (
              <li key={v.key}>
                <Link href={`/venues?v=${v.key}`} prefetch={false} className="panel">
                  <div className="ph"><Img name={v.image} alt="" sizes="(min-width: 900px) 20vw, 80vw" /></div>
                  <span className="panel-info">
                    <span className="panel-name">{v.short}</span>
                    <span className="panel-place">{v.place}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section className="sec" data-bg="peach" aria-labelledby="students">
        <div className="wrap">
          <div className="split-head reviews-head head-filled">
            <figure className="spread" data-reveal>
              <blockquote><p>“I feel like I found my passion.”</p></blockquote>
              <figcaption>Corina Jäger, Google review</figcaption>
            </figure>
            <div className="split-head-side review-side" data-reveal>
              <div className="face-stack" aria-hidden="true">
                <Photo name="group-banner" alt="" sizes="72px" />
                <Photo name="garlands" alt="" sizes="72px" />
                <Photo name="beach-joy" alt="" sizes="72px" />
                <Photo name="deck-circle" alt="" sizes="72px" />
              </div>
              <p>But don’t take our word for it – see here what our students say.</p>
              <Link href="/about#words" prefetch={false} className="btn btn-maroon">Watch student videos</Link>
            </div>
          </div>
          <h2 id="students" className="sr-only">See what our students say</h2>
        </div>
        <div className="marquee-wrap" data-reveal>
          <Reviews />
        </div>
      </section>

      {/* Closing: fits with the footer */}
      <section className="sec closing fit-footer on-dark" aria-labelledby="join">
        <Photo name="beach-joy" alt="" sizes="100vw" className="closing-bg" />
        <div className="wrap closing-inner">
          <h2 id="join" data-reveal>Join our Yoga Teacher Training</h2>
          <p className="lead" data-reveal>Explore our upcoming trainings, discover your preferred destination and find the program that resonates with you.</p>
          <div className="btn-row" data-reveal>
            <Link href="/contact" prefetch={false} className="btn btn-coral">Enquire now</Link>
            <Link href="/trainings" prefetch={false} className="btn btn-ghost">Find your date</Link>
          </div>
        </div>
      </section>
    </>
  );
}
