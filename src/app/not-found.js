import Link from 'next/link';
import Img from '@/components/Img';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="sec fit-footer nf" data-bg="blush" aria-labelledby="nf-title">
      <div className="wrap nf-inner">
        <Img name="logo-mark" alt="" sizes="120px" className="nf-mark" />
        <h1 id="nf-title">This page has moved on</h1>
        <p className="lead">The page you are looking for does not exist. Find a training date or get in touch.</p>
        <div className="btn-row">
          <Link href="/trainings" prefetch={false} className="btn btn-maroon">See all dates</Link>
          <Link href="/contact" prefetch={false} className="btn btn-ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
