/* Shared building blocks for inner pages */

function PageHead({ eyebrow, title, lede }){
  return (
    <section className="page-head">
      <div className="wrap">
        <Reveal className="sec-head" style={{maxWidth:'20ch'}}>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h1 page-title">{title}</h1>
          {lede ? <p className="lede" style={{maxWidth:'46ch'}}>{lede}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}

function StatsBand(){
  return (
    <section className="statsband">
      <div className="wrap">
        <div className="statsband-grid">
          {STATS.map((s,i)=>(
            <Reveal key={i} delay={(i%4)+1} className="sb-stat">
              <div className="v"><Counter value={s.value} prefix={s.prefix||''} suffix={s.suffix||''} /></div>
              <div className="l">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand(){
  return (
    <section className="ctaband section-pad">
      <div className="wrap">
        <Reveal className="ctaband-inner">
          <span className="eyebrow" style={{justifyContent:'center'}}>Request counsel</span>
          <h2 className="h2" style={{marginTop:20, maxWidth:'16ch', marginInline:'auto'}}>
            Let’s talk, <span className="serif-em">in confidence.</span>
          </h2>
          <p className="lede" style={{marginTop:18, maxWidth:'44ch', marginInline:'auto'}}>
            A partner reviews every enquiry personally and replies within one business day.
          </p>
          <a href="contact.html" className="btn btn-primary" style={{marginTop:30}}>
            Start a conversation <span className="arr">{I.arrow}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

Object.assign(window, { PageHead, StatsBand, CtaBand });
