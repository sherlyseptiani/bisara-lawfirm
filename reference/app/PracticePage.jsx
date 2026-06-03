/* Practice page — roomy editorial rows */

function PracticeRow({ p, i }){
  return (
    <Reveal as="article" className="prow" delay={1}>
      <div className="prow-n">{p.n}</div>
      <div className="prow-main">
        <h3 className="prow-title">{p.title}</h3>
        <p className="prow-desc">{p.desc}</p>
        <div className="p-tags">
          {p.tags.map((t,k)=><span key={k}>{t}</span>)}
        </div>
      </div>
    </Reveal>
  );
}

function PracticePage(){
  return (
    <React.Fragment>
      <PageHead eyebrow="Practice" title={<React.Fragment>Six disciplines. <span className="serif-em">One standard.</span></React.Fragment>}
        lede="Deep, partner-led expertise across the matters that decide a company’s future — advised as a single, coordinated team." />
      <section className="section-pad" style={{paddingTop:'clamp(8px,2vw,28px)'}}>
        <div className="wrap">
          <div className="prow-list">
            {PRACTICE.map((p,i)=> <PracticeRow key={p.n} p={p} i={i} />)}
          </div>
        </div>
      </section>
      <CtaBand />
    </React.Fragment>
  );
}

mountPage(<PracticePage />, { active: 'practice' });
