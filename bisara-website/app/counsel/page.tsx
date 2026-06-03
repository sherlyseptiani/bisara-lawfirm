import Nav from '../components/Nav';
import Footer from '../components/Footer';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import content from '@/content.json';

export default function CounselPage() {
  const titleParts = content.counselPage.pageHead.title.split(content.counselPage.pageHead.emphasizedWord);

  return (
    <>
      <Nav />
      <main className="app has-pagetop">
        <PageHead
          eyebrow={content.counselPage.pageHead.eyebrow}
          title={
            <>
              {titleParts[0]}
              <span className="serif-em">{content.counselPage.pageHead.emphasizedWord}</span>
            </>
          }
          lede={content.counselPage.pageHead.lede}
        />

        <section className="section-pad" style={{ paddingTop: 'clamp(8px,2vw,28px)' }}>
          <div className="wrap">
            <div className="team-grid roomy">
              {content.team.members.map((t, i) => (
                <Reveal key={i} delay={((i % 2) + 1) as 1 | 2 | 3 | 4 | 5 | 6}>
                  <article className="t-card glass">
                    <div className="t-avatar">{t.initials}</div>
                    <h3>{t.name}</h3>
                    <div className="role">{t.role}</div>
                    <div className="focus">{t.focus}</div>
                    <div className="bar">{t.bar}</div>
                  </article>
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
