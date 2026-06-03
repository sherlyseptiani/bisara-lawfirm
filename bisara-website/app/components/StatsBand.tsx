import Reveal from './Reveal';
import Counter from './Counter';
import content from '@/content.json';

export default function StatsBand() {
  return (
    <section className="statsband">
      <div className="wrap">
        <div className="statsband-grid">
          {content.stats.items.map((s, i) => (
            <Reveal key={i} delay={((i % 4) + 1) as 1 | 2 | 3 | 4 | 5 | 6} className="sb-stat">
              <div className="v">
                <Counter value={s.value} prefix={s.prefix || ''} suffix={s.suffix} />
              </div>
              <div className="l">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
