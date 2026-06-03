import Link from 'next/link';
import Reveal from './Reveal';
import { Icons } from './Icons';
import content from '@/content.json';

export default function PracticeTeaser() {
  return (
    <section className="section-pad practice-teaser" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{content.practice.eyebrow}</span>
          <h2 className="h2" style={{ marginTop: 18 }}>{content.practice.sectionTitle}</h2>
        </Reveal>
        <ol className="pt-list">
          {content.practice.areas.map((p, i) => (
            <Reveal as="li" key={p.n} delay={((i % 3) + 1) as 1 | 2 | 3 | 4 | 5 | 6}>
              <Link href="/practice/" className="pt-row">
                <span className="pt-n">{p.n}</span>
                <span className="pt-title">{p.title}</span>
                <span className="pt-arr">{Icons.arrow}</span>
              </Link>
            </Reveal>
          ))}
        </ol>
        <Reveal className="pt-foot">
          <Link href="/practice/" className="text-link">
            {content.practice.linkText} <span className="arr">{Icons.arrow}</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
