import Nav from '../components/Nav';
import Footer from '../components/Footer';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { Icons } from '../components/Icons';
import content from '@/content.json';

const iconMap: Record<string, React.ReactNode> = {
  scale: Icons.scale,
  globe: Icons.globe,
  shield: Icons.shield,
};

export default function FirmPage() {
  const titleParts = content.firmPage.pageHead.title.split(content.firmPage.pageHead.emphasizedWord);
  const aboutTitleParts = content.firmPage.about.title.split(content.firmPage.about.emphasizedWord);

  return (
    <>
      <Nav />
      <main className="app has-pagetop">
        <PageHead
          eyebrow={content.firmPage.pageHead.eyebrow}
          title={
            <>
              {titleParts[0]}
              <span className="serif-em">{content.firmPage.pageHead.emphasizedWord}</span>
              {titleParts[1]}
            </>
          }
          lede={content.firmPage.pageHead.lede}
        />

        <section className="section-pad" style={{ paddingTop: 'clamp(20px,3vw,40px)' }}>
          <div className="wrap about-grid">
            <Reveal className="about-copy">
              <h2 className="h2">
                {aboutTitleParts[0]}
                <span className="serif-em">{content.firmPage.about.emphasizedWord}</span>
                {aboutTitleParts[1]}
              </h2>
              <p className="lede" style={{ marginTop: 24 }}>
                {content.firmPage.about.description}
              </p>
              <div className="about-lead-list">
                {content.firmPage.about.highlights.map((r, i) => (
                  <div className="row" key={i}>
                    <span className="ic">{iconMap[r.icon]}</span>
                    <p style={{ color: 'var(--ink-dim)' }}>
                      <b style={{ color: 'var(--ink)' }}>{r.bold}</b> {r.text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className="about-figure glass">
                <div className="ph">
                  <span>{content.firmPage.about.figureLabel}</span>
                </div>
                <div className="about-stat-float glass">
                  <div className="v">{content.firmPage.about.statValue}</div>
                  <div className="faint" style={{ fontSize: '.86rem', marginTop: 2 }}>
                    {content.firmPage.about.statLabel}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-pad" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal className="sec-head">
              <span className="eyebrow">{content.why.eyebrow}</span>
              <h2 className="h2" style={{ marginTop: 18 }}>{content.why.sectionTitle}</h2>
            </Reveal>
            <div className="why-grid">
              {content.why.items.map((w, i) => (
                <Reveal key={i} delay={((i % 2) + 1) as 1 | 2 | 3 | 4 | 5 | 6}>
                  <div className="why-card glass">
                    <div className="num">0{i + 1}</div>
                    <div>
                      <h3 className="h3">{w.title}</h3>
                      <p>{w.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
        <Footer />
      </main>
    </>
  );
}
