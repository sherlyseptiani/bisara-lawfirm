/* Home page content */

function Intro(){
  return (
    <section id="intro" className="section-pad intro">
      <div className="wrap intro-grid">
        <Reveal className="intro-label">
          <span className="eyebrow">The Firm</span>
        </Reveal>
        <Reveal delay={1} className="intro-body">
          <h2 className="intro-statement">
            We act when the stakes leave <span className="serif-em">no room for error.</span>
          </h2>
          <p className="lede" style={{marginTop:28, maxWidth:'48ch'}}>
            Bisara &amp; Co. pairs the discretion of a boutique with the firepower of a full-service practice —
            partner-led, cross-border, and built to win.
          </p>
          <a href="firm.html" className="text-link">About the firm <span className="arr">{I.arrow}</span></a>
        </Reveal>
      </div>
    </section>
  );
}

function PracticeTeaser(){
  return (
    <section className="section-pad practice-teaser" style={{paddingTop:0}}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">Practice</span>
          <h2 className="h2" style={{marginTop:18}}>Six disciplines. One standard.</h2>
        </Reveal>
        <ol className="pt-list">
          {PRACTICE.map((p,i)=>(
            <Reveal as="li" key={p.n} delay={(i%3)+1}>
              <a href="practice.html" className="pt-row">
                <span className="pt-n">{p.n}</span>
                <span className="pt-title">{p.title}</span>
                <span className="pt-arr">{I.arrow}</span>
              </a>
            </Reveal>
          ))}
        </ol>
        <Reveal className="pt-foot">
          <a href="practice.html" className="text-link">Explore the full practice <span className="arr">{I.arrow}</span></a>
        </Reveal>
      </div>
    </section>
  );
}

function Home(){
  return (
    <React.Fragment>
      <Hero />
      <Intro />
      <StatsBand />
      <PracticeTeaser />
      <CtaBand />
    </React.Fragment>
  );
}

mountPage(<Home />, { active: null, overHero: true });
