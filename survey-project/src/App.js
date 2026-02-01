import { useState, useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import db from "./firebase";
import SECTIONS, { blankAnswers } from "./surveyData";

/* ─────────────────────────────────────────────
   REUSABLE UI COMPONENTS
   ───────────────────────────────────────────── */

function ProgressBar({ current, total }) {
  const pct = (current / total) * 100;
  return (
    <div style={{ marginBottom: 28 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 12,
          color: "#64748b",
          marginBottom: 6,
          fontWeight: 600,
          letterSpacing: "0.05em",
          textTransform: "uppercase"
        }}
      >
        <span>
          Section {current} of {total}
        </span>
        <span>{Math.round(pct)}% complete</span>
      </div>
      <div
        style={{
          height: 4,
          background: "#1e293b",
          borderRadius: 2,
          overflow: "hidden"
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
            borderRadius: 2,
            transition: "width 0.4s ease"
          }}
        />
      </div>
    </div>
  );
}

function SectionBadge({ label, title }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: 10,
          background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 18,
          color: "#fff",
          flexShrink: 0,
          boxShadow: "0 4px 14px rgba(59,130,246,0.35)"
        }}
      >
        {label}
      </div>
      <div>
        <div
          style={{
            fontSize: 11,
            color: "#64748b",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            fontWeight: 600
          }}
        >
          Section
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9" }}>{title}</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   QUESTION CARD — renders the right input based on question type
   ───────────────────────────────────────────── */

function QuestionCard({ question, value, onChange, error, index }) {
  const { id, label, type, options, required, placeholder } = question;

  const toggleCheckbox = (opt) => {
    const next = value.includes(opt)
      ? value.filter((v) => v !== opt)
      : [...value, opt];
    onChange(id, next);
  };

  /* shared option renderer for radio / rating / checkbox */
  const renderOption = (opt, i) => {
    const isRadioOrRating = type === "radio" || type === "rating";
    const selected = isRadioOrRating ? value === opt : value.includes(opt);

    /* rating uses a unique colour per level */
    const ratingColors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6"];
    const accent =
      type === "rating" ? ratingColors[i] : "#3b82f6";

    return (
      <label
        key={opt}
        onClick={() =>
          type === "checkbox" ? toggleCheckbox(opt) : onChange(id, opt)
        }
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          cursor: "pointer",
          background: selected ? `${accent}15` : "#0f1724",
          border: selected ? `1px solid ${accent}` : "1px solid #243447",
          borderRadius: 8,
          padding: "9px 14px",
          transition: "all 0.15s"
        }}
      >
        {/* indicator circle (radio/rating) or square (checkbox) */}
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: type === "checkbox" ? 4 : "50%",
            flexShrink: 0,
            border: selected ? `2px solid ${accent}` : "2px solid #475569",
            background:
              type === "checkbox" && selected ? accent : "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.15s"
          }}
        >
          {type === "checkbox" && selected && (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path
                d="M1.5 5L4 7.5L8.5 2.5"
                stroke="white"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {type !== "checkbox" && selected && (
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: accent
              }}
            />
          )}
        </div>
        <span style={{ color: selected ? "#e2e8f0" : "#94a3b8", fontSize: 13 }}>
          {opt}
        </span>
      </label>
    );
  };

  return (
    <div
      style={{
        background: "#1a2332",
        border: error ? "1px solid #ef4444" : "1px solid #243447",
        borderRadius: 12,
        padding: "20px 22px",
        marginBottom: 14,
        transition: "border-color 0.2s"
      }}
    >
      {/* question number + label */}
      <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
        <span
          style={{
            background: "#243447",
            color: "#94a3b8",
            borderRadius: 6,
            width: 26,
            height: 26,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
            flexShrink: 0,
            marginTop: 1
          }}
        >
          {index}
        </span>
        <div>
          <span
            style={{
              color: "#e2e8f0",
              fontSize: 14,
              fontWeight: 600,
              lineHeight: 1.5
            }}
          >
            {label}
          </span>
          {required && <span style={{ color: "#ef4444", marginLeft: 4 }}>*</span>}
        </div>
      </div>

      {/* ── TEXT INPUT ── */}
      {type === "text" && (
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(id, e.target.value)}
          style={{
            width: "100%",
            background: "#0f1724",
            border: "1px solid #243447",
            borderRadius: 8,
            color: "#e2e8f0",
            padding: "10px 14px",
            fontSize: 13,
            outline: "none",
            boxSizing: "border-box",
            transition: "border-color 0.2s"
          }}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#243447")}
        />
      )}

      {/* ── TEXTAREA ── */}
      {type === "textarea" && (
        <textarea
          value={value}
          placeholder={placeholder}
          rows={3}
          onChange={(e) => onChange(id, e.target.value)}
          style={{
            width: "100%",
            background: "#0f1724",
            border: "1px solid #243447",
            borderRadius: 8,
            color: "#e2e8f0",
            padding: "10px 14px",
            fontSize: 13,
            outline: "none",
            resize: "vertical",
            boxSizing: "border-box",
            fontFamily: "inherit",
            transition: "border-color 0.2s"
          }}
          onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
          onBlur={(e) => (e.target.style.borderColor = "#243447")}
        />
      )}

      {/* ── RADIO / RATING / CHECKBOX (options list) ── */}
      {(type === "radio" || type === "rating" || type === "checkbox") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {options.map((opt, i) => renderOption(opt, i))}
        </div>
      )}

      {/* validation error */}
      {error && (
        <div
          style={{
            color: "#ef4444",
            fontSize: 12,
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            gap: 5
          }}
        >
          ⚠ {error}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   SUCCESS SCREEN — shown after a response is saved
   ───────────────────────────────────────────── */

function SuccessScreen({ onReset, totalResponses }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f1724",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20
      }}
    >
      <div style={{ textAlign: "center", maxWidth: 460 }}>
        {/* green checkmark circle */}
        <div
          style={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            margin: "0 auto 28px",
            background: "linear-gradient(135deg, #22c55e, #16a34a)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 30px rgba(34,197,94,0.35)"
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13L9 17L19 7"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 700, margin: "0 0 10px" }}>
          Thank You!
        </h1>
        <p style={{ color: "#64748b", fontSize: 15, margin: "0 0 6px", lineHeight: 1.6 }}>
          Your response has been recorded successfully.
        </p>
        <p style={{ color: "#475569", fontSize: 13, margin: "0 0 30px" }}>
          You are response{" "}
          <strong style={{ color: "#3b82f6" }}>#{totalResponses}</strong> —
          your feedback will help improve the clearance system at MMU.
        </p>

        <button
          onClick={onReset}
          style={{
            background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "11px 28px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Submit Another Response
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN APP
   ───────────────────────────────────────────── */

export default function App() {
  const [sec, setSec] = useState(0);
  const [answers, setAnswers] = useState(blankAnswers());
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [totalResponses, setTotalResponses] = useState(0);

  /* fetch current response count from Firestore on mount */
  useEffect(() => {
    (async () => {
      try {
        const snapshot = await getDocs(collection(db, "surveyResponses"));
        setTotalResponses(snapshot.size);
      } catch (err) {
        console.error("Could not fetch response count:", err);
      }
    })();
  }, []);

  /* generic answer updater — works for every input type */
  const onChange = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (errors[id])
      setErrors((prev) => {
        const n = { ...prev };
        delete n[id];
        return n;
      });
  };

  /* validate only the current section */
  const validate = (i) => {
    const errs = {};
    SECTIONS[i].questions.forEach((q) => {
      if (!q.required) return;
      const v = answers[q.id];
      if (q.type === "checkbox" ? v.length === 0 : !v || !v.trim())
        errs[q.id] = "This question is required.";
    });
    return errs;
  };

  const goNext = () => {
    const e = validate(sec);
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setErrors({});
    setSec((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setErrors({});
    setSec((s) => s - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* save to Firestore */
  const submit = async () => {
    const e = validate(sec);
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setSubmitting(true);
    try {
      await addDoc(collection(db, "surveyResponses"), {
        ...answers,
        submittedAt: new Date()
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Firestore write failed:", err);
      alert("Something went wrong saving your response. Please try again.");
    }
    setSubmitting(false);
  };

  /* reset everything for a fresh submission */
  const reset = () => {
    setAnswers(blankAnswers());
    setSec(0);
    setSubmitted(false);
    setErrors({});
  };

  /* ── SUCCESS SCREEN ── */
  if (submitted)
    return <SuccessScreen onReset={reset} totalResponses={totalResponses + 1} />;

  /* ── SURVEY FORM ── */
  const section = SECTIONS[sec];
  /* running question number across all sections */
  let qNum = SECTIONS.slice(0, sec).reduce(
    (sum, s) => sum + s.questions.length,
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f1724",
        color: "#e2e8f0",
        fontFamily: "'Segoe UI', system-ui, sans-serif"
      }}
    >
      {/* ── STICKY HEADER ── */}
      <div
        style={{
          background: "linear-gradient(160deg, #1a2744 0%, #0f1724 100%)",
          borderBottom: "1px solid #1e3a5f",
          padding: "16px 24px",
          position: "sticky",
          top: 0,
          zIndex: 10
        }}
      >
        <div
          style={{
            maxWidth: 680,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          {/* logo + title */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#f1f5f9",
                  letterSpacing: "-0.01em"
                }}
              >
                Student Clearance Survey
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "#64748b",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em"
                }}
              >
                Multimedia University of Kenya
              </div>
            </div>
          </div>

          {/* live response counter */}
          <div
            style={{
              fontSize: 11,
              color: "#475569",
              background: "#1e293b",
              padding: "4px 10px",
              borderRadius: 20
            }}
          >
            {totalResponses} responses so far
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "28px 20px 40px" }}>
        <ProgressBar current={sec + 1} total={SECTIONS.length} />
        <SectionBadge label={section.label} title={section.title} />

        {/* question cards */}
        <div style={{ marginTop: 20 }}>
          {section.questions.map((q) => {
            qNum++;
            return (
              <QuestionCard
                key={q.id}
                question={q}
                value={answers[q.id]}
                onChange={onChange}
                error={errors[q.id]}
                index={qNum}
              />
            );
          })}
        </div>

        {/* ── NAVIGATION BUTTONS ── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 28,
            gap: 12
          }}
        >
          {/* Back button (hidden on first section) */}
          {sec > 0 ? (
            <button
              onClick={goBack}
              style={{
                background: "#1e293b",
                color: "#94a3b8",
                border: "1px solid #243447",
                borderRadius: 8,
                padding: "11px 22px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {/* Next / Submit */}
          {sec < SECTIONS.length - 1 ? (
            <button
              onClick={goNext}
              style={{
                background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "11px 26px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(59,130,246,0.35)"
              }}
            >
              Next →
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={submitting}
              style={{
                background: submitting
                  ? "#334155"
                  : "linear-gradient(135deg, #22c55e, #16a34a)",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "11px 28px",
                fontSize: 14,
                fontWeight: 600,
                cursor: submitting ? "not-allowed" : "pointer",
                boxShadow: submitting
                  ? "none"
                  : "0 4px 14px rgba(34,197,94,0.35)"
              }}
            >
              {submitting ? "Submitting…" : "Submit Survey ✓"}
            </button>
          )}
        </div>

        {/* ── FOOTER NOTE ── */}
        <p
          style={{
            textAlign: "center",
            color: "#334155",
            fontSize: 11,
            marginTop: 32,
            lineHeight: 1.5
          }}
        >
          All responses are confidential and used solely for academic research.
          <br />
          Fields marked with <span style={{ color: "#ef4444" }}>*</span> are
          required.
        </p>
      </div>
    </div>
  );
}
