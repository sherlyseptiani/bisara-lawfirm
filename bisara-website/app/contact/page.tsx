'use client';

import { useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import PageHead from '../components/PageHead';
import Reveal from '../components/Reveal';
import { Icons } from '../components/Icons';
import content from '@/content.json';

const iconMap: Record<string, React.ReactNode> = {
  pin: Icons.pin,
  phone: Icons.phone,
  mail: Icons.mail,
  clock: Icons.clock,
};

// Format phone number for WhatsApp (remove + and spaces)
const getWhatsAppLink = (phone: string) => {
  const cleaned = phone.replace(/\D/g, '');
  return `https://wa.me/${cleaned}`;
};

const valueMap: Record<string, string> = {
  address: content.firm.address,
  phone: content.firm.phone,
  email: content.firm.email,
  hours: content.firm.hours,
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    area: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const titleParts = content.contactPage.pageHead.title.split(content.contactPage.pageHead.emphasizedWord);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    const fields = content.contactPage.form.fields;

    if (!formData.name.trim()) e.name = fields.name.error;
    if (!formData.email.trim()) {
      e.email = fields.email.error;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      e.email = fields.email.invalidError || fields.email.error;
    }
    if (formData.phone && !/^[+\d().\-\s]{6,}$/.test(formData.phone)) {
      e.phone = fields.phone.error;
    }
    if (!formData.area) e.area = fields.area.error;
    if (!formData.message.trim() || formData.message.trim().length < 12) {
      e.message = fields.message.error;
    }

    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      const first = document.querySelector('.field.error input, .field.error select, .field.error textarea') as HTMLElement;
      if (first) first.focus();
      return;
    }

    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 900);
  };

  const fieldClass = (key: string) => 'field' + (errors[key] ? ' error' : '');

  if (sent) {
    return (
      <>
        <Nav />
        <main className="app has-pagetop">
          <PageHead
            eyebrow={content.contactPage.pageHead.eyebrow}
            title={
              <>
                {titleParts[0]}
                <span className="serif-em">{content.contactPage.pageHead.emphasizedWord}</span>
              </>
            }
            lede={content.contactPage.pageHead.lede}
          />
          <section className="section-pad" style={{ paddingTop: 'clamp(8px,2vw,28px)' }}>
            <div className="wrap contact-grid">
              <div />
              <Reveal delay={2}>
                <div className="form-panel glass">
                  <div className="form-success">
                    <div className="ring">{Icons.check}</div>
                    <h3 className="h3" style={{ fontFamily: 'var(--serif)' }}>
                      {content.contactPage.form.success.title}
                    </h3>
                    <p>
                      {content.contactPage.form.success.message.replace('{name}', formData.name.split(' ')[0])}
                    </p>
                    <button
                      className="btn btn-ghost"
                      style={{ marginTop: 24 }}
                      onClick={() => {
                        setSent(false);
                        setFormData({ name: '', email: '', phone: '', area: '', message: '' });
                      }}
                    >
                      {content.contactPage.form.success.resetButton}
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
          <Footer />
        </main>
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="app has-pagetop">
        <PageHead
          eyebrow={content.contactPage.pageHead.eyebrow}
          title={
            <>
              {titleParts[0]}
              <span className="serif-em">{content.contactPage.pageHead.emphasizedWord}</span>
            </>
          }
          lede={content.contactPage.pageHead.lede}
        />

        <section className="section-pad" style={{ paddingTop: 'clamp(8px,2vw,28px)' }}>
          <div className="wrap contact-grid">
            <Reveal className="contact-info">
              <div className="contact-list">
                {content.contactPage.contactInfo.map((it, i) => (
                  <div className="item" key={i}>
                    <span className="ic">{iconMap[it.icon]}</span>
                    <div>
                      <div className="k">{it.label}</div>
                      <div className="val">{valueMap[it.valueKey]}</div>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href={getWhatsAppLink(content.firm.phone)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                {Icons.whatsapp} Chat on WhatsApp
              </a>
            </Reveal>
            <Reveal delay={2}>
              <form className="form-panel glass" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={fieldClass('name')}>
                    <label>
                      {content.contactPage.form.fields.name.label}{' '}
                      <span className="req">*</span>
                    </label>
                    <input
                      value={formData.name}
                      onChange={handleChange('name')}
                      placeholder={content.contactPage.form.fields.name.placeholder}
                      autoComplete="name"
                    />
                    <div className="err">{errors.name}</div>
                  </div>
                  <div className={fieldClass('email')}>
                    <label>
                      {content.contactPage.form.fields.email.label}{' '}
                      <span className="req">*</span>
                    </label>
                    <input
                      value={formData.email}
                      onChange={handleChange('email')}
                      placeholder={content.contactPage.form.fields.email.placeholder}
                      autoComplete="email"
                      inputMode="email"
                    />
                    <div className="err">{errors.email}</div>
                  </div>
                </div>
                <div className="form-row">
                  <div className={fieldClass('phone')}>
                    <label>{content.contactPage.form.fields.phone.label}</label>
                    <input
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      placeholder={content.contactPage.form.fields.phone.placeholder}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                    <div className="err">{errors.phone}</div>
                  </div>
                  <div className={fieldClass('area')}>
                    <label>
                      {content.contactPage.form.fields.area.label}{' '}
                      <span className="req">*</span>
                    </label>
                    <select value={formData.area} onChange={handleChange('area')}>
                      <option value="">{content.contactPage.form.fields.area.placeholder}</option>
                      {content.practice.areas.map((p) => (
                        <option key={p.n} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      <option value="Other">{content.contactPage.form.fields.area.otherOption}</option>
                    </select>
                    <div className="err">{errors.area}</div>
                  </div>
                </div>
                <div className={fieldClass('message')}>
                  <label>
                    {content.contactPage.form.fields.message.label}{' '}
                    <span className="req">*</span>
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={handleChange('message')}
                    placeholder={content.contactPage.form.fields.message.placeholder}
                  />
                  <div className="err">{errors.message}</div>
                </div>
                <div className="form-foot">
                  <p className="form-note">{content.contactPage.form.note}</p>
                  <button className="btn btn-primary btn-submit" disabled={busy}>
                    {busy ? (
                      content.contactPage.form.sendingText
                    ) : (
                      <>
                        {content.contactPage.form.submitButton}{' '}
                        <span className="arr">{Icons.arrow}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
