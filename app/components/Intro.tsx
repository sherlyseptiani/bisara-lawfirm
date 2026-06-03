import Link from 'next/link';
import Reveal from './Reveal';
import { Icons } from './Icons';
import content from '@/content.json';

export default function Intro() {
  const statementParts = content.intro.statement.split(content.intro.emphasizedPhrase);

  return (
    <section id="intro" className="section-pad intro">
      <div className="wrap intro-grid">
        <Reveal className="intro-label">
          <span className="eyebrow">{content.intro.eyebrow}</span>
        </Reveal>
        <Reveal delay={1} className="intro-body">
          <h2 className="intro-statement">
            {statementParts[0]}
            <span className="serif-em">{content.intro.emphasizedPhrase}</span>
            {statementParts[1]}
          </h2>
          <p className="lede" style={{ marginTop: 28, maxWidth: '48ch' }}>
            {content.intro.description}
          </p>
          <Link href="/firm/" className="text-link">
            {content.intro.linkText} <span className="arr">{Icons.arrow}</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
