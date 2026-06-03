import Reveal from './Reveal';

interface PageHeadProps {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
}

export default function PageHead({ eyebrow, title, lede }: PageHeadProps) {
  return (
    <section className="page-head">
      <div className="wrap">
        <Reveal className="sec-head" style={{ maxWidth: '20ch' }}>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h1 page-title">{title}</h1>
          {lede ? <p className="lede" style={{ maxWidth: '46ch' }}>{lede}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}
