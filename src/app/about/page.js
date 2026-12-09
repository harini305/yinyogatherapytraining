import Link from 'next/link';
import { Photo } from '@/components/Img';
import InkLine from '@/components/InkLine';
import PillarScroller from '@/components/PillarScroller';
import TeamGrid from '@/components/TeamGrid';
import VideoSwitcher from '@/components/VideoSwitcher';
import { YYT, ABOUT, VALUES, VALUES_QUOTE, VALUES_NOTE } from '@/data';

export const metadata = {
  title: 'About Yin Yoga Therapy®',
  description: 'Yin Yoga Therapy®, the method created by Alexandra Denkinger M.D.(Acu), and the #YinLove team of The Body-Mind-Soul Centre, a Yoga Alliance Registered Yoga School.',
};

const ps = (blocks = []) => blocks.filter((b) => b.p).map((b) => b.p);

export default function About() {
  const what = ps(YYT['What Is Yin Yoga Therapy®?']);
  const founder = ps(YYT['Meet the Founder: Alexandra Denkinger, M.D.(Acu)']);
  const about = ps(ABOUT['About Us']);
  return (
    <>
      <section className="sec band" data-bg="maroon" aria-labelledby="about-title">
        <div className="wrap band-inner">
          <div>
            <h1 id="about-title" data-reveal>About Us</h1>
            <p className="lead" data-reveal>{about[2]}</p>
          </div>
          <Link href="/trainings" prefetch={false} className="btn btn-coral" data-reveal>See all dates</Link>
        </div>
      </section>

      <section className="sec" data-bg="blush" aria-labelledby="method">
        <div className="wrap">
          <PillarScroller
            intro={
              <>
                <h2 id="method" data-reveal>What Is Yin Yoga Therapy®?</h2>
                <p data-reveal>{what[0]}</p>
                <p data-reveal>{what[1]}</p>
              </>
            }
          />
        </div>
      </section>

      <section className="sec" data-bg="blush" aria-labelledby="founder">
        <div className="wrap">
          <div className="founder on-dark">
            <div className="founder-left">
              <h2 id="founder" data-reveal>The Vision Behind Yin Yoga Therapy®</h2>
              <div className="pebble founder-photo" data-unmask>
                <Photo name="alex-gratitude" alt="Alexandra Denkinger in meditation, hands in prayer" sizes="(min-width: 900px) 34vw, 86vw" />
              </div>
            </div>
            <div className="founder-right">
              <div className="founder-id" data-reveal>
                <Photo name="team-alexandra" alt="Portrait of Alexandra Denkinger" sizes="96px" className="founder-portrait" />
                <div>
                  <h3>Alexandra Denkinger, M.D.(Acu)</h3>
                  <p>Founder of Yin Yoga Therapy® and The Body-Mind-Soul Centre</p>
                </div>
              </div>
              <div className="stack" data-reveal>
                <p>{founder[0]}</p>
                <p>{founder[1]}</p>
                <p>{founder[3]}</p>
              </div>
              <blockquote className="founder-quote" data-reveal>{founder[6]}</blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" data-bg="peach" aria-labelledby="team-title">
        <div className="wrap">
          <div className="split-head">
            <h2 id="team-title" data-reveal>Your #YinLove Team</h2>
            <p className="split-head-side" data-reveal>{about[0]}</p>
          </div>
          <div data-reveal><TeamGrid /></div>
        </div>
      </section>

      <section className="sec values" data-bg="maroon" aria-labelledby="values-title" data-ink-scope>
        <div className="wrap values-grid">
          <div className="values-head">
            <h2 id="values-title" data-reveal>Our Core Values</h2>
            <p className="values-quote" data-reveal>{VALUES_QUOTE}</p>
            <div className="pebble alt values-photo" data-unmask>
              <Photo name="garlands" alt="Graduates in white with flower garlands" sizes="(min-width: 900px) 30vw, 80vw" />
            </div>
          </div>
          <div className="values-list-wrap">
            <InkLine variant="wave" className="values-ink" />
            <dl className="values-list">
              {VALUES.map((v) => (
                <div key={v.name} data-reveal>
                  <dt>{v.name}</dt>
                  <dd>{v.line}</dd>
                </div>
              ))}
            </dl>
            <p className="values-note" data-reveal>{VALUES_NOTE}</p>
          </div>
        </div>
      </section>

      <section className="sec fit-footer" data-bg="blush" aria-labelledby="words">
        <div className="wrap stories">
          <div className="stories-head">
            <h2 id="words" data-reveal>See what our students say</h2>
            <p data-reveal>Our school is rooted in decades of teaching experience, positive student feedback and a growing international community of Yin Yoga Therapy practitioners and teachers.</p>
            <Link href="/trainings" prefetch={false} className="btn btn-maroon" data-reveal>Find your training</Link>
          </div>
          <div className="stories-player" data-reveal><VideoSwitcher /></div>
        </div>
      </section>
    </>
  );
}
