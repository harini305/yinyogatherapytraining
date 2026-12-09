// The logo's hand-drawn ink outline, reduced to one continuous stroke that draws with scroll.
const PATHS = {
  loop: 'M40 610 C 20 470, 120 420, 90 300 S 30 90, 190 60 S 470 40, 520 170 S 560 400, 470 470 S 300 560, 330 640 S 520 700, 580 650',
  wave: 'M10 80 C 120 10, 220 150, 330 80 S 540 10, 650 80 S 860 150, 970 80 S 1180 10, 1290 80',
};
export default function InkLine({ variant = 'loop', className = '' }) {
  const vb = variant === 'wave' ? '0 0 1300 160' : '0 0 600 700';
  return (
    <svg className={`ink ${className}`} viewBox={vb} fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path data-ink d={PATHS[variant]} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
