import styles from './ResultCard.module.css';

const TYPE_CLASS = { video: 'tagVideo', notes: 'tagNotes', practice: 'tagPractice', book: 'tagBook', article: 'tagNotes' };
const TYPE_LABEL = { video: '▶ Video', notes: '📝 Notes', practice: '✏️ Practice', book: '📖 Book', article: '📄 Article' };

function formatText(text) {
  if (!text) return [];
  const lines = text.split('\n');
  const out = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length) {
      out.push(<ul key={Math.random()} className={styles.list}>{listItems}</ul>);
      listItems = [];
    }
  };

  lines.forEach((line, i) => {
    if (!line.trim()) { flushList(); return; }
    const html = line
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.*?)`/g, '<code>$1</code>');
    if (line.startsWith('- ')) {
      listItems.push(<li key={i} className={styles.li} dangerouslySetInnerHTML={{ __html: html.replace(/^-\s/, '') }} />);
    } else {
      flushList();
      out.push(<p key={i} className={styles.p} dangerouslySetInnerHTML={{ __html: html }} />);
    }
  });
  flushList();
  return out;
}

export default function ResultCard({ result, exam, subject, mode, onPYQ, onRelated }) {
  return (
    <div className={styles.wrap}>

      {result.answer && (
        <div className={styles.ansCard}>
          <div className={styles.ansHeader}>
            <span className={styles.ansLabel}>💡 {mode} · {exam.name}{subject ? ` — ${subject}` : ''}</span>
            <span className={styles.examTag} style={{ color: exam.color }}>{exam.icon} {exam.name}</span>
          </div>
          <div className={styles.ansBody}>{formatText(result.answer)}</div>
        </div>
      )}

      {result.formulas?.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionTitle}><span>📐</span> Key Formulas</div>
          <div className={styles.formulaBox}>
            {result.formulas.map((f, i) => <div key={i} className={styles.formulaRow}>→ {f}</div>)}
          </div>
        </section>
      )}

      {result.steps?.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionTitle}><span>🔢</span> Step-by-Step Solution</div>
          <div className={styles.steps}>
            {result.steps.map((s, i) => (
              <div className={styles.step} key={i}>
                <div className={styles.stepNum}>{i + 1}</div>
                <div className={styles.stepBody}>
                  <strong>{s.title}: </strong>
                  <span dangerouslySetInnerHTML={{ __html: s.detail.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {result.tips?.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionTitle}><span>⚡</span> Exam Tips & Tricks</div>
          <div className={styles.tipsGrid}>
            {result.tips.map((t, i) => (
              <div className={styles.tip} key={i}>
                <div className={styles.tipIcon}>{t.icon}</div>
                <div className={styles.tipText} dangerouslySetInnerHTML={{ __html: t.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {result.pyq?.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionTitle}><span>📋</span> Previous Year Questions</div>
          <div className={styles.pyqList}>
            {result.pyq.map((p, i) => (
              <button className={styles.pyqItem} key={i} onClick={() => onPYQ(p.question)}>
                <div className={styles.pyqMeta}>
                  <span className={styles.pyqYear} style={{ color: exam.color, background: exam.color + '18' }}>{p.exam} {p.year}</span>
                  {p.marks && <span className={styles.pyqMarks}>{p.marks} marks</span>}
                </div>
                <div className={styles.pyqQ}>{p.question}</div>
                <div className={styles.pyqCta}>Click to solve →</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {result.resources?.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionTitle}><span>🔗</span> Study Resources</div>
          <div className={styles.resGrid}>
            {result.resources.map((r, i) => (
              <a key={i} className={styles.resCard} href={r.url} target="_blank" rel="noopener noreferrer">
                <span className={`${styles.resType} ${styles[TYPE_CLASS[r.type] || 'tagNotes']}`}>{TYPE_LABEL[r.type] || r.type}</span>
                <div className={styles.resTitle}>{r.title}</div>
                <div className={styles.resDesc}>{r.description}</div>
                <div className={styles.resSrc}>{r.source} ↗</div>
              </a>
            ))}
          </div>
        </section>
      )}

      {result.related?.length > 0 && (
        <section className={styles.section}>
          <div className={styles.sectionTitle}><span>🧠</span> Explore More</div>
          <div className={styles.relRow}>
            {result.related.map((q, i) => (
              <button key={i} className={styles.relChip} onClick={() => onRelated(q)}>{q}</button>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
