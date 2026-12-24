/* eslint-disable @next/next/no-img-element */
/* eslint-disable react/no-unescaped-entities */

"use client";

import React, {
  useEffect, useMemo, useRef, useState, useCallback,
} from "react";
import {
  BookOpen, X, Search, Highlighter, ChevronLeft, ChevronRight, List,
  GraduationCap, MapPin, Globe, Sparkles, Lightbulb,
  Shield, Target, ArrowRight, Hash, ImageIcon, Bookmark, BookMarked,
  Copy, Check, Type, Maximize2, Minimize2, Clock, ExternalLink,
} from "lucide-react";
import { ACCENT, CH1_SLIDES, CHAPTERS, GLOSSARY } from "./aboutBookData";
import "./about.css";

/* ═══════════════════════════════════════════════════════════════════════
   LEAF BUILDER  (flat page array with TOC + Glossary bookends)
   ═══════════════════════════════════════════════════════════════════════ */

function buildLeaves() {
  const leaves = [];
  const chapterStart = {};
  leaves.push({ kind: "toc-a" }, { kind: "toc-b" });
  CHAPTERS.forEach((ch) => {
    chapterStart[ch.num] = leaves.length;
    ch.leaves.forEach((lf) => leaves.push({ ...lf, ch }));
    if (ch.leaves.length % 2 !== 0) leaves.push({ kind: "blank", ch });
  });
  const glossaryStart = leaves.length;
  leaves.push({ kind: "glossary-a" }, { kind: "glossary-b" });
  // final "what's next" spread
  const finalStart = leaves.length;
  leaves.push({ kind: "final-a" }, { kind: "final-b" });
  return { leaves, chapterStart, glossaryStart, finalStart };
}

const {
  leaves: LEAVES,
  chapterStart: CH_START,
  glossaryStart: GLOSSARY_START,
} = buildLeaves();

/* ── search index ── */
const SEARCH_INDEX = [];
CHAPTERS.forEach((ch) => {
  ch.leaves.forEach((lf, li) => {
    (lf.blocks || []).forEach((b) => {
      const txt = b.text || (Array.isArray(b.items) ? b.items.join(" ") : "");
      if (txt) SEARCH_INDEX.push({
        chNum: ch.num,
        title: ch.title,
        snippet: txt,
        leaf: CH_START[ch.num] + li,
      });
    });
  });
});

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */

export default function AboutBook() {
  const [view,       setView]       = useState("cover");
  const [leaf,       setLeaf]       = useState(0);
  const [isMobile,   setIsMobile]   = useState(false);
  const [flip,       setFlip]       = useState(null);
  const [anim,       setAnim]       = useState("");
  const [tocOpen,    setTocOpen]    = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query,      setQuery]      = useState("");
  const [highlighter,setHighlighter]= useState(false);
  const [highlights, setHighlights] = useState(() => new Set());
  const [focusMode,  setFocusMode]  = useState(false);
  const [fontSize,   setFontSize]   = useState("normal"); // 'compact' | 'normal' | 'large'
  const [bookmark,   setBookmark]   = useState(null);
  const [copied,     setCopied]     = useState(null);
  const [ch1Slide,   setCh1Slide]   = useState(0);
  const [resumeLeaf, setResumeLeaf] = useState(null);

  /* responsive */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const update = () => setIsMobile(mq.matches);
    update(); mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* restore session position */
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("bk-leaf");
      if (saved) setResumeLeaf(Number(saved));
    } catch {}
  }, []);

  /* save position on tab switch */
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && view === "reading") {
        try { sessionStorage.setItem("bk-leaf", String(leaf)); } catch {}
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [view, leaf]);

  const step    = isMobile ? 1 : 2;
  const maxLeaf = LEAVES.length - 1;
  const progress = Math.round((leaf / maxLeaf) * 100);

  const snap = useCallback((idx) => {
    let i = Math.max(0, Math.min(maxLeaf, idx));
    if (!isMobile && i % 2 !== 0) i -= 1;
    return i;
  }, [isMobile, maxLeaf]);

  const FLIP_MS = 720;
  const flipRef = useRef(null);

  const finalizeFlip = useCallback(() => {
    const f = flipRef.current;
    if (!f) return;
    flipRef.current = null;
    setLeaf((cur) => snap(f.dir === "next" ? cur + step : cur - step));
    setFlip(null);
  }, [snap, step]);

  useEffect(() => {
    if (!flip) return;
    const t = setTimeout(finalizeFlip, FLIP_MS + 140);
    return () => clearTimeout(t);
  }, [flip, finalizeFlip]);

  useEffect(() => { flipRef.current = flip; }, [flip]);

  const goNext = useCallback(() => {
    if (flip || anim) return;
    if (leaf + step > maxLeaf) return;
    if (isMobile) {
      setFlip({ dir: "next", mobile: true, front: leaf, back: leaf + 1, under: leaf + 1 });
    } else {
      setFlip({ dir: "next", front: leaf + 1, back: leaf + 2, underLeft: leaf, underRight: leaf + 3 });
    }
  }, [flip, anim, leaf, step, maxLeaf, isMobile]);

  const goPrev = useCallback(() => {
    if (flip || anim) return;
    if (leaf - step < 0) return;
    if (isMobile) {
      setFlip({ dir: "prev", mobile: true, front: leaf, back: leaf - 1, under: leaf - 1 });
    } else {
      setFlip({ dir: "prev", front: leaf, back: leaf - 1, underLeft: leaf - 2, underRight: leaf + 1 });
    }
  }, [flip, anim, leaf, step, isMobile]);

  const jumpTo = useCallback((idx) => {
    if (flip || anim) return;
    setLeaf(snap(idx)); setTocOpen(false); setSearchOpen(false);
  }, [snap, flip, anim]);

  /* book open / close */
  const openBook = useCallback((startLeaf = 0) => {
    setLeaf(startLeaf); setAnim("opening");
    setTimeout(() => { setView("reading"); setAnim(""); }, 900);
  }, []);

  const closeBook = useCallback(() => {
    try { sessionStorage.setItem("bk-leaf", String(leaf)); } catch {}
    setAnim("closing");
    setTimeout(() => { setView("cover"); setAnim(""); }, 900);
  }, [leaf]);

  /* ch1 autoplay */
  useEffect(() => {
    const t = setInterval(() => setCh1Slide((s) => (s + 1) % CH1_SLIDES.length), 3500);
    return () => clearInterval(t);
  }, []);

  /* swipe */
  const touchRef = useRef(null);
  const onTouchStart = useCallback((e) => {
    touchRef.current = e.touches[0].clientX;
  }, []);
  const onTouchEnd = useCallback((e) => {
    if (touchRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchRef.current;
    touchRef.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) goNext(); else goPrev();
  }, [goNext, goPrev]);

  /* keyboard */
  useEffect(() => {
    if (view !== "reading") return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "Escape") {
        if (searchOpen) { setSearchOpen(false); setQuery(""); }
        else if (tocOpen) setTocOpen(false);
        else if (focusMode) setFocusMode(false);
        else closeBook();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, goNext, goPrev, searchOpen, tocOpen, focusMode, closeBook]);

  const currentChapter = useMemo(() => {
    if (leaf >= GLOSSARY_START) return { num: "GL", title: "Glossary" };
    if (leaf < CH_START["01"])  return { num: "TOC", title: "Contents" };
    let cur = null;
    for (const ch of CHAPTERS) { if (CH_START[ch.num] <= leaf) cur = ch; }
    return cur;
  }, [leaf]);

  const chapterProgress = useMemo(() => {
    const ch = currentChapter;
    if (!ch || !ch.leaves) return null;
    const start = CH_START[ch.num];
    if (start === undefined) return null;
    const pos = leaf - start;
    const total = ch.leaves.length + (ch.leaves.length % 2 !== 0 ? 1 : 0);
    return { pos: Math.floor(pos / 2) + 1, total: Math.ceil(total / 2) };
  }, [leaf, currentChapter]);

  const toggleHighlight = useCallback((id) => {
    if (!highlighter) return;
    setHighlights((prev) => {
      const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n;
    });
  }, [highlighter]);

  const copyQuote = useCallback((text, id) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }, []);

  const bookmarkCurrent = useCallback(() => {
    setBookmark((prev) => prev === leaf ? null : leaf);
  }, [leaf]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX
      .filter((r) => r.snippet.toLowerCase().includes(q) || r.title.toLowerCase().includes(q))
      .slice(0, 12);
  }, [query]);

  /* ═══════════════════════════════════════════════════════════════════
     BLOCK RENDERER
     ═══════════════════════════════════════════════════════════════════ */

  const renderBlock = (b, key) => {
    switch (b.type) {
      case "eyebrow":
        return <div key={key} className="bk-eyebrow">{b.text}</div>;
      case "h1":
        return <h1 key={key} className="bk-h1">{b.text}</h1>;
      case "role":
        return <p key={key} className="bk-role">{b.text}</p>;
      case "h3":
        return <h3 key={key} className="bk-h3">{b.text}</h3>;
      case "p": {
        const active = highlights.has(key);
        return (
          <p
            key={key}
            className={`bk-p ${highlighter ? "bk-p--hl-mode" : ""} ${active ? "bk-p--hl" : ""}`}
            onClick={() => toggleHighlight(key)}
          >{b.text}</p>
        );
      }
      case "pull": {
        const pullId = `pull-${key}`;
        return (
          <blockquote key={key} className="bk-pull" id={pullId}>
            <span className="bk-pull-quote-icon" aria-hidden>"</span>
            <span>{b.text}</span>
            <button
              className={`bk-pull-copy ${copied === pullId ? "bk-pull-copy--done" : ""}`}
              onClick={() => copyQuote(b.text, pullId)}
              aria-label="Copy quote"
              title="Copy quote"
            >
              {copied === pullId ? <Check size={11} aria-hidden /> : <Copy size={11} aria-hidden />}
            </button>
          </blockquote>
        );
      }
      case "callout":
        return (
          <div key={key} className="bk-callout">
            <span className="bk-callout-icon"><Lightbulb size={14} aria-hidden /></span>
            <span>{b.text}</span>
          </div>
        );
      case "list":
        return b.ordered ? (
          <ol key={key} className="bk-ol">
            {b.items.map((it, i) => (
              <li key={i}><span className="bk-ol-num">{i + 1}</span><span>{it}</span></li>
            ))}
          </ol>
        ) : (
          <ul key={key} className="bk-ul">
            {b.items.map((it, i) => (
              <li key={i}><span className="bk-ul-dot" aria-hidden /><span>{it}</span></li>
            ))}
          </ul>
        );
      case "image":
        return (
          <figure key={key} className="bk-image">
            <div className="bk-image-inner">
              <ImageIcon size={24} aria-hidden />
              <span>{b.label}</span>
            </div>
          </figure>
        );
      case "chips":
        return (
          <div key={key} className="bk-chips-wrap">
            {b.label && <span className="bk-chips-label">{b.label}</span>}
            <div className="bk-chips">{b.items.map((it, i) => <span key={i} className="bk-chip">{it}</span>)}</div>
          </div>
        );
      case "divider":
        return <hr key={key} className="bk-divider" aria-hidden />;
      case "timeline":
        return (
          <div key={key} className="bk-timeline">
            {b.items.map((it, i) => (
              <div key={i} className="bk-timeline-item">
                <span className="bk-timeline-dot" aria-hidden />
                <div>
                  <span className="bk-timeline-year">{it.year}</span>
                  <span className="bk-timeline-text">{it.text}</span>
                </div>
              </div>
            ))}
          </div>
        );
      case "statrow":
        return (
          <div key={key} className="bk-statrow">
            {b.items.map((it, i) => (
              <div key={i} className="bk-stat">
                <span className="bk-stat-val">{it.value}</span>
                <span className="bk-stat-lbl">{it.label}</span>
              </div>
            ))}
          </div>
        );
      case "linkcard":
        return (
          <a key={key} className="bk-linkcard" href={b.url} target="_blank" rel="noopener noreferrer">
            <div className="bk-linkcard-inner">
              <span className="bk-linkcard-label">{b.label}</span>
              <span className="bk-linkcard-desc">{b.desc}</span>
            </div>
            <ExternalLink size={14} aria-hidden className="bk-linkcard-icon" />
          </a>
        );
      case "finalcta":
        return (
          <div key={key} className="bk-finalcta">
            <a href="/contact" className="bk-finalcta-btn bk-finalcta-btn--primary">
              Start a conversation <ArrowRight size={14} aria-hidden />
            </a>
            <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer" className="bk-finalcta-btn bk-finalcta-btn--secondary">
              Explore DoItWithAI.tools <ExternalLink size={13} aria-hidden />
            </a>
          </div>
        );
      default:
        return null;
    }
  };

  /* ═══════════════════════════════════════════════════════════════════
     LEAF RENDERER
     ═══════════════════════════════════════════════════════════════════ */

  const renderLeaf = (lf, leafIdx) => {
    if (!lf) return <div className="bk-page bk-page--empty" />;
    const key = `lf${leafIdx}`;

    if (lf.kind === "blank")
      return <div className="bk-page bk-page--blank" />;

    if (lf.kind === "toc-a") return (
      <div className="bk-page bk-page--toc-intro">
        <div className="bk-toc-brand">
          <div className="bk-toc-mark">SM</div>
          <div>
            <div className="bk-toc-title">The Making of an AI Builder</div>
            <div className="bk-toc-sub">The journey of Sufian Mustafa</div>
          </div>
        </div>
        <p className="bk-toc-blurb">A first-person account — from a single line of HTML in a university classroom to local AI agents and a commercial AI SEO SaaS. Fourteen chapters, built layer by layer.</p>
        <div className="bk-toc-meta">
          <span><GraduationCap size={13} aria-hidden /> MSc Computer Science</span>
          <span><MapPin size={13} aria-hidden /> Rawalpindi, PK</span>
          <span><Globe size={13} aria-hidden /> AI SEO SaaS &amp; Agents</span>
        </div>
        <div className="bk-toc-hint">Use ← → arrow keys or swipe to navigate · Esc to close</div>
      </div>
    );

    if (lf.kind === "toc-b") return (
      <div className="bk-page bk-page--toc">
        <div className="bk-eyebrow" style={{ marginBottom: "10px" }}>Table of Contents</div>
        <div className="bk-toc-list">
          {CHAPTERS.map((ch) => (
            <button key={ch.num} className="bk-toc-item" onClick={() => jumpTo(CH_START[ch.num])}>
              <span className="bk-toc-num">{ch.num}</span>
              <span className="bk-toc-name">{ch.title}</span>
              <span className="bk-toc-time"><Clock size={10} aria-hidden /> ~{ch.readTime}m</span>
              <ChevronRight size={13} className="bk-toc-arrow" aria-hidden />
            </button>
          ))}
          <button className="bk-toc-item bk-toc-item--gloss" onClick={() => jumpTo(GLOSSARY_START)}>
            <span className="bk-toc-num"><Hash size={12} aria-hidden /></span>
            <span className="bk-toc-name">Glossary</span>
            <span className="bk-toc-time" />
            <ChevronRight size={13} className="bk-toc-arrow" aria-hidden />
          </button>
        </div>
      </div>
    );

    if (lf.kind === "ch1-content") return (
      <div className="bk-page bk-page--content">
        {lf.blocks.map((b, i) => renderBlock(b, `${key}-${i}`))}
      </div>
    );

    if (lf.kind === "ch1-slider") return (
      <div className="bk-page bk-page--slider">
        <div className="bk-slider">
          <div className="bk-slider-stage">
            {CH1_SLIDES.map((s, i) => (
              <div
                key={i}
                className={`bk-slide ${i === ch1Slide ? "bk-slide--active" : ""}`}
                style={{ "--tint": s.tint }}
              >
                <div className="bk-slide-ph">
                  <ImageIcon size={28} aria-hidden />
                  <span>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="bk-slider-dots">
            {CH1_SLIDES.map((_, i) => (
              <button
                key={i}
                className={`bk-slider-dot ${i === ch1Slide ? "bk-slider-dot--active" : ""}`}
                onClick={() => setCh1Slide(i)}
                aria-label={`Image ${i + 1}`}
              />
            ))}
          </div>
          <div className="bk-slider-labels">
            <p className="bk-slider-cap">Rawalpindi, Pakistan</p>
            <p className="bk-slider-cap">Solo-built AI SaaS &amp; Agents</p>
            <p className="bk-slider-cap">Every layer, one builder</p>
            <p className="bk-slider-cap">Replace with your photos</p>
          </div>
        </div>
      </div>
    );

    if (lf.kind === "content") return (
      <div className="bk-page bk-page--content">
        {lf.blocks.map((b, i) => renderBlock(b, `${key}-${i}`))}
      </div>
    );

    if (lf.kind === "glossary-a") return (
      <div className="bk-page bk-page--content">
        <div className="bk-eyebrow">Reference</div>
        <h1 className="bk-h1">Glossary</h1>
        <p className="bk-p">Key terms and systems referenced throughout the journey.</p>
        <div className="bk-gloss-list">
          {GLOSSARY.slice(0, 7).map((g) => (
            <div key={g.term} className="bk-gloss-item">
              <span className="bk-gloss-term">{g.term}</span>
              <span className="bk-gloss-def">{g.def}</span>
            </div>
          ))}
        </div>
      </div>
    );

    if (lf.kind === "glossary-b") return (
      <div className="bk-page bk-page--content">
        <div className="bk-gloss-list" style={{ marginTop: "1.6rem" }}>
          {GLOSSARY.slice(7).map((g) => (
            <div key={g.term} className="bk-gloss-item">
              <span className="bk-gloss-term">{g.term}</span>
              <span className="bk-gloss-def">{g.def}</span>
            </div>
          ))}
        </div>
      </div>
    );

    if (lf.kind === "final-a") return (
      <div className="bk-page bk-page--final-a">
        <div className="bk-final-mark"><Sparkles size={22} aria-hidden /></div>
        <h2 className="bk-final-title">The story continues.</h2>
        <p className="bk-final-body">The most important chapters are the ones still being written — scaling DoItWithAI.tools Studio toward ContentGrit, deepening local AI agents, and building real systems from first principles.</p>
        <p className="bk-final-body">If you've read this far, you understand how this work thinks and what it builds.</p>
      </div>
    );

    if (lf.kind === "final-b") return (
      <div className="bk-page bk-page--final-b">
        <div className="bk-final-next-label">What would you like to do next?</div>
        <div className="bk-final-next-grid">
          <a href="/contact" className="bk-final-next-card bk-final-next-card--primary">
            <Target size={20} aria-hidden />
            <span className="bk-final-next-card-title">Start a conversation</span>
            <span className="bk-final-next-card-sub">Strategy, consultation, or collaboration</span>
          </a>
          <a href="https://doitwithai.tools" target="_blank" rel="noopener noreferrer" className="bk-final-next-card">
            <Globe size={20} aria-hidden />
            <span className="bk-final-next-card-title">Explore DoItWithAI.tools</span>
            <span className="bk-final-next-card-sub">100+ free SEO tools, 950+ prompts &amp; AI Content Studio</span>
          </a>
          <a href="https://lionxe.com" target="_blank" rel="noopener noreferrer" className="bk-final-next-card">
            <Shield size={20} aria-hidden />
            <span className="bk-final-next-card-title">Read the LIONXE™ Blueprint</span>
            <span className="bk-final-next-card-sub">The documented four-pillar standard</span>
          </a>
        </div>
      </div>
    );

    return <div className="bk-page bk-page--empty" />;
  };

  /* ═══════════════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════════════ */

  return (
    <section
      className={`about-root bk-font-${fontSize}`}
      style={{ "--accent": ACCENT }}
      aria-label="About Sufian Mustafa — The Making of an AI Builder"
    >
      {/* ambient bg */}
      <div className="about-bg" aria-hidden>
        <div className="about-bg-grid" />
        <div className="about-bg-glow about-bg-glow--1" />
        <div className="about-bg-glow about-bg-glow--2" />
      </div>

      {/* ═══════════════ COVER ═══════════════ */}
      {(view === "cover" || anim === "opening" || anim === "closing") && (
        <div className={`bk-cover-wrap ${anim === "opening" ? "bk-cover-wrap--opening" : ""} ${anim === "closing" ? "bk-cover-wrap--closing" : ""}`}>
          <div className="bk-cover">
            <div className="bk-cover-spine" aria-hidden />
            <div className="bk-cover-content">
              <div className="bk-cover-badge"><BookOpen size={13} aria-hidden /> An illustrated journey</div>
              <div className="bk-cover-mark">SM</div>
              
              <h1 className="bk-cover-title">The Making of an AI Builder</h1>
              <p className="bk-cover-author">Sufian Mustafa</p>
              <p className="bk-cover-tag">Founder &amp; AI SEO Builder · DoItWithAI.tools · Applied AI Systems</p>

              <div className="bk-cover-actions">
                <button className="bk-cover-open" onClick={() => openBook(0)}>
                  Open the book <ArrowRight size={15} aria-hidden />
                </button>
                {resumeLeaf !== null && resumeLeaf > 0 && (
                  <button
                    className="bk-cover-resume"
                    onClick={() => { openBook(resumeLeaf); setResumeLeaf(null); }}
                  >
                    <BookMarked size={14} aria-hidden />
                    Continue reading
                  </button>
                )}
              </div>
            </div>
            <div className="bk-cover-foil"   aria-hidden />
            <div className="bk-cover-inner-shadow" aria-hidden />
          </div>
          <p className="bk-cover-hint">A first-person account, built layer by layer.</p>
        </div>
      )}

      {/* ═══════════════ READER ═══════════════ */}
      {(view === "reading" || anim === "opening" || anim === "closing") && (
        <div className={`bk-reader ${focusMode ? "bk-reader--focus" : ""} ${anim === "opening" ? "bk-reader--opening" : ""} ${anim === "closing" ? "bk-reader--closing" : ""}`}>

          {/* toolbar */}
          <div className={`bk-toolbar ${focusMode ? "bk-toolbar--focus" : ""}`}>
            <div className="bk-toolbar-left">
              <button className="bk-tool" onClick={closeBook} aria-label="Close book" title="Close book">
                <X size={16} aria-hidden />
              </button>
              <button className="bk-tool" onClick={() => setTocOpen((v) => !v)} aria-label="Table of contents" title="Contents">
                <List size={16} aria-hidden />
              </button>
              <button
                className={`bk-tool ${bookmark === leaf ? "bk-tool--on" : ""}`}
                onClick={bookmarkCurrent}
                aria-label={bookmark === leaf ? "Remove bookmark" : "Bookmark this page"}
                title="Bookmark"
              >
                {bookmark === leaf ? <BookMarked size={16} aria-hidden /> : <Bookmark size={16} aria-hidden />}
              </button>
            </div>

            <div className="bk-toolbar-center">
              <span className="bk-toolbar-chapter">
                {currentChapter?.num === "TOC" || currentChapter?.num === "GL"
                  ? currentChapter.title
                  : `Ch ${currentChapter?.num} · ${currentChapter?.title}`}
              </span>
              {chapterProgress && (
                <span className="bk-toolbar-chprog">
                  {chapterProgress.pos}/{chapterProgress.total}
                </span>
              )}
            </div>

            <div className="bk-toolbar-right">
              {/* font size */}
              <div className="bk-font-switcher" role="group" aria-label="Font size">
                {["compact","normal","large"].map((sz) => (
                  <button
                    key={sz}
                    className={`bk-font-btn ${fontSize === sz ? "bk-font-btn--on" : ""}`}
                    onClick={() => setFontSize(sz)}
                    aria-label={`Font size ${sz}`}
                    aria-pressed={fontSize === sz}
                  >
                    <Type size={sz === "compact" ? 11 : sz === "normal" ? 13 : 15} aria-hidden />
                  </button>
                ))}
              </div>
              <button
                className={`bk-tool ${highlighter ? "bk-tool--on" : ""}`}
                onClick={() => setHighlighter((v) => !v)}
                aria-label="Highlighter"
                aria-pressed={highlighter}
                title="Highlighter"
              >
                <Highlighter size={16} aria-hidden />
              </button>
              <button
                className={`bk-tool ${focusMode ? "bk-tool--on" : ""}`}
                onClick={() => setFocusMode((v) => !v)}
                aria-label={focusMode ? "Exit focus mode" : "Focus mode"}
                title="Focus mode"
              >
                {focusMode ? <Minimize2 size={16} aria-hidden /> : <Maximize2 size={16} aria-hidden />}
              </button>
              <button className="bk-tool" onClick={() => setSearchOpen(true)} aria-label="Search" title="Search">
                <Search size={16} aria-hidden />
              </button>
            </div>
          </div>

          {/* progress bar */}
          <div className="bk-progress">
            <div className="bk-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          {/* chapter rail */}
          {!isMobile ? (
            <div className="bk-rail" aria-hidden>
              {CHAPTERS.map((ch) => {
                const isCur = currentChapter?.num === ch.num;
                return (
                  <button
                    key={ch.num}
                    className={`bk-rail-dot ${isCur ? "bk-rail-dot--active" : ""}`}
                    onClick={() => jumpTo(CH_START[ch.num])}
                    title={`Ch ${ch.num} — ${ch.title}`}
                  >
                    <span className="bk-rail-label">{ch.num}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <button className="bk-mobile-chap-btn" onClick={() => setTocOpen(true)} aria-label="Open table of contents">
              {currentChapter?.num === "TOC" || currentChapter?.num === "GL"
                ? currentChapter.title
                : `Ch ${currentChapter?.num} of ${CHAPTERS.length} · ${currentChapter?.title}`}
              <ChevronRight size={13} aria-hidden />
            </button>
          )}

          {/* spread */}
          <div
            className="bk-stage"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              className="bk-nav bk-nav--prev"
              onClick={goPrev}
              disabled={leaf <= 0 || !!flip}
              aria-label="Previous page"
            >
              <ChevronLeft size={21} aria-hidden />
            </button>

            <div className={`bk-spread ${flip ? "bk-spread--flipping" : ""}`}>
              {!isMobile && (
                <>
                  <div className="bk-leaf bk-leaf--left">
                    {renderLeaf(
                      LEAVES[flip ? flip.underLeft : leaf],
                      flip ? flip.underLeft : leaf,
                    )}
                  </div>
                  <div className="bk-spine" aria-hidden />
                  <div className="bk-leaf bk-leaf--right">
                    {renderLeaf(
                      LEAVES[flip ? flip.underRight : leaf + 1],
                      flip ? flip.underRight : leaf + 1,
                    )}
                  </div>
                  {flip && (
                    <div
                      className={`bk-flip bk-flip--${flip.dir}`}
                      onAnimationEnd={(e) => { if (e.target === e.currentTarget) finalizeFlip(); }}
                    >
                      <div className="bk-flip-face bk-flip-front">{renderLeaf(LEAVES[flip.front], flip.front)}</div>
                      <div className="bk-flip-face bk-flip-back">{renderLeaf(LEAVES[flip.back], flip.back)}</div>
                      <div className="bk-flip-shadow" aria-hidden />
                    </div>
                  )}
                </>
              )}
              {isMobile && (
                <>
                  <div className="bk-leaf bk-leaf--left">
                    {renderLeaf(LEAVES[flip ? flip.under : leaf], flip ? flip.under : leaf)}
                  </div>
                  {flip && (
                    <div
                      className={`bk-flip bk-flip--m-${flip.dir}`}
                      onAnimationEnd={(e) => { if (e.target === e.currentTarget) finalizeFlip(); }}
                    >
                      <div className="bk-flip-face bk-flip-front">{renderLeaf(LEAVES[flip.front], flip.front)}</div>
                      <div className="bk-flip-face bk-flip-back">{renderLeaf(LEAVES[flip.back], flip.back)}</div>
                      <div className="bk-flip-shadow" aria-hidden />
                    </div>
                  )}
                </>
              )}
            </div>

            <button
              className="bk-nav bk-nav--next"
              onClick={goNext}
              disabled={leaf + step > maxLeaf || !!flip}
              aria-label="Next page"
            >
              <ChevronRight size={21} aria-hidden />
            </button>
          </div>

          {/* footer */}
          <div className="bk-footer">
            <span>
              {isMobile
                ? `Page ${leaf + 1} of ${LEAVES.length}`
                : `Pages ${leaf + 1}–${Math.min(leaf + 2, LEAVES.length)} of ${LEAVES.length}`}
            </span>
            {highlighter && (
              <span className="bk-footer-hint">
                <Highlighter size={11} aria-hidden /> Tap any paragraph to highlight
              </span>
            )}
            {bookmark !== null && (
              <span className="bk-footer-bookmark">
                <Bookmark size={11} aria-hidden />
                Bookmarked p.{bookmark + 1}
                {bookmark !== leaf && (
                  <button className="bk-footer-jump" onClick={() => jumpTo(bookmark)}>
                    Jump there
                  </button>
                )}
              </span>
            )}
          </div>

          {/* ── focus mode overlay ── */}
          {focusMode && (
            <div className="bk-focus-overlay" aria-hidden onClick={() => setFocusMode(false)}>
              <button className="bk-focus-exit" onClick={() => setFocusMode(false)}>
                <Minimize2 size={14} aria-hidden /> Exit Focus
              </button>
            </div>
          )}

          {/* ── TOC drawer ── */}
          {tocOpen && (
            <div className="bk-drawer" role="dialog" aria-label="Table of contents" aria-modal="true">
              <div className="bk-drawer-head">
                <span>Contents</span>
                <button className="bk-tool" onClick={() => setTocOpen(false)} aria-label="Close contents">
                  <X size={15} aria-hidden />
                </button>
              </div>
              <div className="bk-drawer-list">
                {CHAPTERS.map((ch) => (
                  <button
                    key={ch.num}
                    className={`bk-drawer-item ${currentChapter?.num === ch.num ? "bk-drawer-item--active" : ""}`}
                    onClick={() => jumpTo(CH_START[ch.num])}
                  >
                    <span className="bk-toc-num">{ch.num}</span>
                    <span className="bk-toc-name">{ch.title}</span>
                    <span className="bk-toc-time"><Clock size={9} aria-hidden /> ~{ch.readTime}m</span>
                  </button>
                ))}
                <button className="bk-drawer-item" onClick={() => jumpTo(GLOSSARY_START)}>
                  <span className="bk-toc-num"><Hash size={11} aria-hidden /></span>
                  <span className="bk-toc-name">Glossary</span>
                  <span className="bk-toc-time" />
                </button>
              </div>
            </div>
          )}

          {/* ── Search overlay ── */}
          {searchOpen && (
            <div className="bk-search" role="dialog" aria-label="Search the book" aria-modal="true">
              <div className="bk-search-box">
                <div className="bk-search-input-row">
                  <Search size={15} aria-hidden />
                  <input
                    autoFocus
                    className="bk-search-input"
                    placeholder="Search the book…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <button
                    className="bk-tool"
                    onClick={() => { setSearchOpen(false); setQuery(""); }}
                    aria-label="Close search"
                  >
                    <X size={15} aria-hidden />
                  </button>
                </div>
                <div className="bk-search-results">
                  {query && searchResults.length === 0 && (
                    <p className="bk-search-empty">No matches found.</p>
                  )}
                  {searchResults.map((r, i) => (
                    <button
                      key={i}
                      className="bk-search-result"
                      onClick={() => { jumpTo(r.leaf); setSearchOpen(false); setQuery(""); }}
                    >
                      <span className="bk-search-result-ch">
                        Ch {r.chNum} · {r.title} · Page {r.leaf + 1}
                      </span>
                      <span className="bk-search-result-snip">
                        {r.snippet.length > 110 ? r.snippet.slice(0, 110) + "…" : r.snippet}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
