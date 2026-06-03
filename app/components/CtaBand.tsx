import Link from 'next/link';
import Reveal from './Reveal';
import { Icons } from './Icons';
import content from '@/content.json';

export default function CtaBand() {
  const titleParts = content.ctaBand.title.split(content.ctaBand.emphasizedPhrase);

  return (
    <section className="ctaband section-pad">
      <div className="wrap">
        <Reveal className="ctaband-inner">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            {content.ctaBand.eyebrow}
          </span>
          <h2 className="h2" style={{ marginTop: 20, maxWidth: '16ch', marginInline: 'auto' }}>
            {titleParts[0]}
            <span className="serif-em">{content.ctaBand.emphasizedPhrase}</span>
          </h2>
          <p className="lede" style={{ marginTop: 18, maxWidth: '44ch', marginInline: 'auto' }}>
            {content.ctaBand.description}
          </p>
          <Link href="/contact/" className="btn btn-primary" style={{ marginTop: 30 }}>
            {content.ctaBand.buttonText} <span className="arr">{Icons.arrow}</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
