import { useState, useRef, useCallback } from 'react';
import { EXAM_CATEGORIES, ALL_EXAMS, MODES, EXAMPLES } from './data';
import { solveQuestion } from './api';
import ResultCard from './ResultCard';
import styles from './App.module.css';

export default function App() {
  const [activeCat, setActiveCat]     = useState('school');
  const [examId, setExamId]           = useState('c11_12');
  const [subject, setSubject]         = useState('');
  const [mode, setMode]               = useState('Step-by-step');
  const [question, setQuestion]       = useState('');
  const [imgData, setImgData]         = useState(null); // { data, type }
  const [imgPreview, setImgPreview]   = useState(null);
  const [dragging, setDragging]       = useState(false);
  const [loading, setLoading]         = useState(false);
  const [result, setResult]           = useState(null);
  const [error, setError]             = useState(null);
  const fileRef = useRef();

  const exam      = ALL_EXAMS.find(e => e.id === examId) || ALL_EXAMS[0];
  const catExams  = EXAM_CATEGORIES.find(c => c.id === activeCat)?.exams || [];
  const examples  = EXAMPLES[examId] || EXAMPLES['c11_12'];

  const switchCat = (catId) => {
    const firstExam = EXAM_CATEGORIES.find(c => c.id === catId)?.exams[0];
    setActiveCat(catId);
    if (firstExam) setExamId(firstExam.id);
    setSubject(''); setResult(null); setError(null);
  };

  const switchExam = (id) => {
    setExamId(id); setSubject(''); setResult(null); setError(null);
  };

  const loadImage = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setImgPreview(e.target.result);
      const [, base64] = e.target.result.split(',');
      setImgData({ data: base64, type: file.type });
    };
    reader.readAsDataURL(file);
  }, []);

  const removeImage = () => { setImgData(null); setImgPreview(null); };

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    loadImage(e.dataTransfer.files[0]);
  };

  const ask = useCallback(async (q) => {
    const text = (q ?? question).trim();
    if (!text && !imgData) return;
    setLoading(true); setResult(null); setError(null);
    try {
      const res = await solveQuestion({ exam, subject, mode, question: text, imgData });
      setResult(res);
      if (q) setQuestion(q);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [exam, subject, mode, question, imgData]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); ask(); }
  };

  const canSolve = !loading && (question.trim() || imgData);

  return (
    <div className={styles.app}>

      {/* ── HEADER ── */}
      <header className={styles.header}>
        <div className={styles.badge}>
          <span className={styles.liveDot} />
          AI Tutor · Web Search · Image Solve
        </div>
        <h1 className={styles.h1}>
          <span className={styles.grad1}>Solve Any</span>{' '}
          <span className={styles.grad2}>Indian Exam</span>
        </h1>
        <p className={styles.sub}>
          All exams — School, JEE, NEET, UPSC, Railway, Banking, SSC, CAT & more.<br />
          Type a question or upload a photo of your paper.
        </p>
      </header>

      {/* ── CATEGORY TABS ── */}
      <nav className={styles.catScroll} aria-label="Exam categories">
        {EXAM_CATEGORIES.map(c => (
          <button
            key={c.id}
            className={`${styles.catTab} ${activeCat === c.id ? styles.catTabOn : ''}`}
            onClick={() => switchCat(c.id)}
          >{c.label}</button>
        ))}
      </nav>

      {/* ── EXAM CHIPS ── */}
      <div className={styles.examRow} role="group" aria-label="Exams">
        {catExams.map(e => (
          <button
            key={e.id}
            className={`${styles.examChip} ${examId === e.id ? styles.examChipOn : ''}`}
            style={examId === e.id ? { borderColor: e.color, color: e.color, background: e.color + '14' } : {}}
            onClick={() => switchExam(e.id)}
          >
            <span>{e.icon}</span> {e.name}
          </button>
        ))}
      </div>

      {/* ── SUBJECT PILLS ── */}
      <div className={styles.subjRow} role="group" aria-label="Subjects">
        {exam.subjects.map(s => (
          <button
            key={s}
            className={`${styles.subjPill} ${subject === s ? styles.subjOn : ''}`}
            style={subject === s ? { borderColor: exam.color, color: exam.color, background: exam.color + '14' } : {}}
            onClick={() => setSubject(subject === s ? '' : s)}
          >{s}</button>
        ))}
      </div>

      {/* ── EXAMPLE PILLS ── */}
      <div className={styles.exWrap}>
        <span className={styles.exLabel}>Quick examples</span>
        <div className={styles.exRow}>
          {examples.map(q => (
            <button key={q} className={styles.exPill} onClick={() => { setQuestion(q); setTimeout(() => ask(q), 60); }}>{q}</button>
          ))}
        </div>
      </div>

      {/* ── INPUT PANEL ── */}
      <div className={`${styles.inputCard} ${loading ? styles.inputCardLoading : ''}`}>
        <div className={styles.inputMeta}>
          <span className={styles.metaBadge} style={{ color: exam.color, background: exam.color + '18' }}>{exam.icon} {exam.name}</span>
          {subject && <span className={styles.metaBadge}>{subject}</span>}
          {imgData && <span className={`${styles.metaBadge} ${styles.metaBadgeGreen}`}>📷 Image attached</span>}
        </div>

        <textarea
          className={styles.textarea}
          placeholder={`Type your ${exam.name} question here...\n\nOr upload a photo of your textbook / question paper below ↓`}
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={4}
        />

        {/* IMAGE AREA */}
        {imgPreview ? (
          <div className={styles.imgPreviewWrap}>
            <img src={imgPreview} alt="Uploaded question" className={styles.imgPreview} />
            <button className={styles.imgRemove} onClick={removeImage} aria-label="Remove image">×</button>
          </div>
        ) : (
          <label
            className={`${styles.dropZone} ${dragging ? styles.dropZoneDrag : ''}`}
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={e => loadImage(e.target.files[0])}
            />
            <span className={styles.dropIcon}>📷</span>
            <span className={styles.dropText}>Drop or click to upload question image</span>
            <span className={styles.dropSub}>JPG, PNG, WEBP — textbook pages, screenshots, handwritten notes</span>
          </label>
        )}

        <div className={styles.inputFoot}>
          <div className={styles.modeRow} role="group" aria-label="Solve mode">
            {MODES.map(m => (
              <button key={m} className={`${styles.modeBtn} ${mode === m ? styles.modeBtnOn : ''}`} onClick={() => setMode(m)}>{m}</button>
            ))}
          </div>
          <span className={styles.hint}>⌘ ↵ to solve</span>
        </div>
      </div>

      {/* ── SOLVE BUTTON ── */}
      <button className={styles.solveBtn} onClick={() => ask()} disabled={!canSolve}>
        {loading
          ? <><span className={styles.btnSpinner} /> Searching web & solving...</>
          : <>{exam.icon} Solve this {exam.name} Question</>
        }
      </button>

      {/* ── LOADING ── */}
      {loading && (
        <div className={styles.loading}>
          <div className={styles.loadingSpinner} />
          <p className={styles.loadingTitle}>Solving for <strong>{exam.name}{subject ? ` · ${subject}` : ''}</strong></p>
          <p className={styles.loadingSubtitle}>Fetching PYQs · Finding resources · Web search active</p>
        </div>
      )}

      {/* ── ERROR ── */}
      {error && (
        <div className={styles.error}>
          ⚠️ {error}
        </div>
      )}

      {/* ── RESULTS ── */}
      {result && (
        <ResultCard
          result={result}
          exam={exam}
          subject={subject}
          mode={mode}
          onPYQ={q => { setQuestion(q); ask(q); }}
          onRelated={q => { setQuestion(q); ask(q); }}
        />
      )}

    </div>
  );
}
