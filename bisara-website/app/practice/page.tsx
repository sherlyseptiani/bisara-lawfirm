import Nav from '../components/Nav';
import Footer from '../components/Footer';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import content from '@/content.json';

export default function PracticePage() {
  const titleParts = content.practicePage.pageHead.title.split(content.practicePage.pageHead.emphasizedWord);

  return (
    <>
      <Nav />
      <main className="app has-pagetop">
        <PageHead
          eyebrow={content.practicePage.pageHead.eyebrow}
          title={
            <>
              {titleParts[0]}
              <span className="serif-em">{content.practicePage.pageHead.emphasizedWord}</span>
            </>
          }
          lede={content.practicePage.pageHead.lede}
        />

        <section className="section-pad" style={{ paddingTop: 'clamp(8px,2vw,28px)' }}>
          <div className="wrap">
            <div className="prow-list">
              {content.practice.areas.map((p) => (
                <Reveal as="article" className="prow" delay={1} key={p.n}>
                  <div className="prow-n">{p.n}</div>
                  <div className="prow-main">
                    <h3 className="prow-title">{p.title}</h3>
                    <p className="prow-desc">{p.description}</p>
                    <div className="p-tags">
                      {p.tags.map((t, k) => (
                        <span key={k}>{t}</span>
                      ))}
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
