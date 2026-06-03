/* Contact page — info + validating form */
const { useState: useCS } = React;

function ContactForm(){
  const [v, setV] = useCS({ name:'', email:'', phone:'', area:'', message:'' });
  const [err, setErr] = useCS({});
  const [sent, setSent] = useCS(false);
  const [busy, setBusy] = useCS(false);

  const set = (k) => (e) => {
    setV(s => ({ ...s, [k]: e.target.value }));
    if (err[k]) setErr(s => ({ ...s, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!v.name.trim()) e.name = 'Please tell us your name.';
    if (!v.email.trim()) e.email = 'An email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'That email doesn’t look right.';
    if (v.phone && !/^[+\d().\-\s]{6,}$/.test(v.phone)) e.phone = 'Check the phone number.';
    if (!v.area) e.area = 'Select a practice area.';
    if (!v.message.trim() || v.message.trim().length < 12) e.message = 'A little more detail helps us route you.';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const er = validate();
    setErr(er);
    if (Object.keys(er).length){
      const first = document.querySelector('.field.error input, .field.error select, .field.error textarea');
      if (first) first.focus();
      return;
    }
    setBusy(true);
    setTimeout(() => { setBusy(false); setSent(true); }, 900);
  };

  if (sent){
    return (
      <div className="form-panel glass">
        <div className="form-success">
          <div className="ring">{I.check}</div>
          <h3 className="h3" style={{fontFamily:'var(--serif)'}}>Your enquiry is with us.</h3>
          <p>Thank you, {v.name.split(' ')[0]}. A partner will respond within one business day — in strict confidence.</p>
          <button className="btn btn-ghost" style={{marginTop:24}} onClick={()=>{ setSent(false); setV({name:'',email:'',phone:'',area:'',message:''}); }}>Send another</button>
        </div>
      </div>
    );
  }

  const F = (k) => "field" + (err[k] ? " error" : "");

  return (
    <form className="form-panel glass" onSubmit={submit} noValidate>
      <div className="form-row">
        <div className={F('name')}>
          <label>Full name <span className="req">*</span></label>
          <input value={v.name} onChange={set('name')} placeholder="Jane Halim" autoComplete="name" />
          <div className="err">{err.name}</div>
        </div>
        <div className={F('email')}>
          <label>Email <span className="req">*</span></label>
          <input value={v.email} onChange={set('email')} placeholder="jane@company.com" autoComplete="email" inputMode="email" />
          <div className="err">{err.email}</div>
        </div>
      </div>
      <div className="form-row">
        <div className={F('phone')}>
          <label>Phone</label>
          <input value={v.phone} onChange={set('phone')} placeholder="+62 …" autoComplete="tel" inputMode="tel" />
          <div className="err">{err.phone}</div>
        </div>
        <div className={F('area')}>
          <label>Practice area <span className="req">*</span></label>
          <select value={v.area} onChange={set('area')}>
            <option value="">Select…</option>
            {PRACTICE.map(p => <option key={p.n} value={p.title}>{p.title}</option>)}
            <option value="Other">Something else</option>
          </select>
          <div className="err">{err.area}</div>
        </div>
      </div>
      <div className={F('message')}>
        <label>How can we help? <span className="req">*</span></label>
        <textarea value={v.message} onChange={set('message')} placeholder="Briefly describe your matter. Confidential and without obligation." />
        <div className="err">{err.message}</div>
      </div>
      <div className="form-foot">
        <p className="form-note">Submitting does not create a lawyer–client relationship. All enquiries are privileged &amp; confidential.</p>
        <button className="btn btn-primary btn-submit" disabled={busy}>
          {busy ? 'Sending…' : <React.Fragment>Send enquiry <span className="arr">{I.arrow}</span></React.Fragment>}
        </button>
      </div>
    </form>
  );
}

function ContactPage(){
  const items = [
    { ic:I.pin, k:'Office', val:FIRM.address },
    { ic:I.phone, k:'Telephone', val:FIRM.phone },
    { ic:I.mail, k:'Email', val:FIRM.email },
    { ic:I.clock, k:'Hours', val:FIRM.hours },
  ];
  return (
    <React.Fragment>
      <PageHead eyebrow="Contact" title={<React.Fragment>Let’s talk, <span className="serif-em">in confidence.</span></React.Fragment>}
        lede="Tell us about your matter. A partner reviews every enquiry personally and replies within one business day." />
      <section className="section-pad" style={{paddingTop:'clamp(8px,2vw,28px)'}}>
        <div className="wrap contact-grid">
          <Reveal className="contact-info">
            <div className="contact-list">
              {items.map((it,i)=>(
                <div className="item" key={i}>
                  <span className="ic">{it.ic}</span>
                  <div>
                    <div className="k">{it.k}</div>
                    <div className="val">{it.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={2}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </React.Fragment>
  );
}

mountPage(<ContactPage />, { active: 'contact' });
