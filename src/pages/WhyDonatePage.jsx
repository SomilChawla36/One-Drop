import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useOneDrop } from '../context/OneDropContext';
import Footer from '../components/Footer';
import '../styles/why-donate.css';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: '1. What is the standard minimum age required to donate blood?',
    options: ['14 years old', '18 years old', '25 years old', '30 years old'],
    correctIndex: 1,
    explanation:
      'Donors must be at least 18 years old to legally and safely donate blood without parental consent.',
  },
  {
    id: 2,
    question: '2. What is the minimum body weight required for whole blood donation?',
    options: [
      '40 kg (88 lbs)',
      '45 kg (99 lbs)',
      '50 kg (110 lbs)',
      '65 kg (143 lbs)',
    ],
    correctIndex: 2,
    explanation:
      'A minimum weight of 50 kg (110 lbs) ensures that removing 350-450 ml of blood does not cause hypovolemia or fainting.',
  },
  {
    id: 3,
    question:
      '3. What is the required gap between two consecutive whole blood donations?',
    options: [
      '1 week',
      '4 weeks',
      '90 days (approx. 3 months)',
      '1 full year',
    ],
    correctIndex: 2,
    explanation:
      'A minimum 90-day waiting period allows your body to fully replenish hemoglobin and iron reserves.',
  },
  {
    id: 4,
    question:
      '4. If you have an active fever, cold, or flu symptoms today, can you donate?',
    options: [
      'Yes, donation is always allowed',
      'No, you must wait until fully recovered and symptom-free',
      'Yes, if you take paracetamol right before',
      'Yes, but only plasma units',
    ],
    correctIndex: 1,
    explanation:
      'Donors must be in good health and completely fever/infection-free on donation day.',
  },
  {
    id: 5,
    question:
      '5. What is the recommended waiting period after getting a new tattoo or piercing?',
    options: ['24 hours', '6 months', '5 years', 'No waiting period needed'],
    correctIndex: 1,
    explanation:
      'Standard health safety rules recommend a 6-month deferral to rule out transmission of blood-borne pathogens.',
  },
  {
    id: 6,
    question:
      '6. What is the best preparation before arriving for your blood donation?',
    options: [
      'Fast completely for 24 hours without water',
      'Drink plenty of water and eat a healthy, iron-rich meal',
      'Perform heavy weightlifting right before donating',
      'Drink large quantities of caffeinated energy drinks',
    ],
    correctIndex: 1,
    explanation:
      'Good hydration and a nutritious meal keep your blood pressure stable and prevent lightheadedness.',
  },
  {
    id: 7,
    question:
      '7. Which of the following conditions permanently disqualifies someone from donating?',
    options: [
      'Having had a mild seasonal cough last month',
      'Testing positive for HIV or active Hepatitis B / C',
      'Having seasonal spring allergies',
      'Wearing corrective prescription glasses',
    ],
    correctIndex: 1,
    explanation:
      'Chronic viral blood infections like HIV or Hepatitis carry serious transfusion risk and cause permanent deferral.',
  },
  {
    id: 8,
    question:
      '8. How long does the actual blood collection (needle draw) take?',
    options: ['8 to 12 minutes', '45 seconds', '3 to 4 hours', 'A full day'],
    correctIndex: 0,
    explanation:
      'The actual blood drawing process takes only 8 to 12 minutes; the rest of the appointment is registration and resting.',
  },
  {
    id: 9,
    question:
      '9. Can you contract HIV or other infections from donating blood?',
    options: [
      'No, sterile single-use disposable needles are used once and discarded',
      'Yes, needles and tubing are reused between donors',
      'Yes, blood donation always weakens immunity permanently',
      'Only if you donate more than once',
    ],
    correctIndex: 0,
    explanation:
      'Donating blood is 100% safe. Every kit and needle is pre-sterilized, used only once, and immediately disposed of.',
  },
  {
    id: 10,
    question:
      '10. How quickly does the human body replace the lost fluid (plasma) volume after donating?',
    options: [
      'Within 24 to 48 hours with adequate fluids',
      'It takes 6 to 12 months',
      'Plasma volume is never regenerated',
      'It takes 2 years',
    ],
    correctIndex: 0,
    explanation:
      'Your body replenishes plasma fluid within 24 to 48 hours, while red blood cells rebuild in 4 to 6 weeks.',
  },
];

const MYTHS = [
  {
    myth: 'Blood donation is extremely painful.',
    fact: 'Most donors experience only brief discomfort from the needle.',
  },
  {
    myth: 'Donating blood means losing a dangerous amount of blood.',
    fact: 'Only a small portion of blood is collected during a donation.',
  },
  {
    myth: 'Blood donation takes the whole day.',
    fact: 'The donation itself is relatively quick, although screening and recovery take additional time.',
  },
  {
    myth: 'Only rare blood types are useful.',
    fact: 'Every blood type can be important when patients need compatible blood.',
  },
];

function EligibilityQuizModal({ onClose }) {
  const { showToast } = useOneDrop();
  const [answers, setAnswers] = useState({});
  const [missingHighlight, setMissingHighlight] = useState([]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState(null);
  const [showReview, setShowReview] = useState(false);
  const scrollBodyRef = useRef(null);

  const answeredCount = Object.keys(answers).length;

  const handleSelect = (qIdx, optIdx) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    setMissingHighlight((prev) => prev.filter((i) => i !== qIdx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const unanswered = [];
    QUIZ_QUESTIONS.forEach((_, idx) => {
      if (answers[idx] === undefined) unanswered.push(idx);
    });

    if (unanswered.length > 0) {
      setMissingHighlight(unanswered);
      showToast(
        `Please answer all questions (Missing: Q${unanswered
          .map((i) => i + 1)
          .join(', Q')})`,
        'error',
        4000
      );
      const firstEl = document.getElementById(`quiz-q-${unanswered[0]}`);
      if (firstEl) {
        firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsVerifying(true);
    setTimeout(() => {
      let correctCount = 0;
      const reviewDetails = QUIZ_QUESTIONS.map((q, idx) => {
        const userAns = answers[idx];
        const isCorrect = userAns === q.correctIndex;
        if (isCorrect) correctCount++;
        return {
          num: idx + 1,
          question: q.question,
          userChoice: q.options[userAns],
          correctChoice: q.options[q.correctIndex],
          isCorrect,
          explanation: q.explanation,
        };
      });

      const marks = correctCount * 10;
      const isEligible = marks >= 80;
      setIsVerifying(false);
      setResult({ marks, correctCount, isEligible, reviewDetails });

      if (isEligible) {
        showToast(
          `Passed with ${marks}/100 Marks! You are eligible to donate.`,
          'success',
          5000
        );
      } else {
        showToast(
          `Scored ${marks}/100 Marks. Need >= 80 to qualify.`,
          'error',
          5000
        );
      }
    }, 800);
  };

  const handleRetry = () => {
    setAnswers({});
    setMissingHighlight([]);
    setResult(null);
    setShowReview(false);
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
  };

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div>
          <span className="quiz-badge">10 MCQs &bull; 100 Marks Total</span>
          <div style={{ fontSize: '0.85rem', color: '#4b5563', marginTop: '4px' }}>
            Pass Mark: <strong>&ge; 80 Marks (80%)</strong> to qualify as an
            eligible donor.
          </div>
        </div>
        <div
          id="quiz-progress-pill"
          style={{
            fontSize: '0.8rem',
            background: '#f3f4f6',
            padding: '4px 10px',
            borderRadius: '12px',
            fontWeight: 600,
            color: '#374151',
          }}
        >
          Answered: <span id="quiz-answered-count">{answeredCount}</span> / 10
        </div>
      </div>

      {!result ? (
        <form id="eligibility-quiz-form" onSubmit={handleSubmit}>
          <div
            style={{ maxHeight: '55vh', overflowY: 'auto', paddingRight: '6px' }}
            id="quiz-scroll-body"
            ref={scrollBodyRef}
          >
            {QUIZ_QUESTIONS.map((q, qIdx) => {
              const isAnswered = answers[qIdx] !== undefined;
              const isMissing = missingHighlight.includes(qIdx);
              return (
                <div
                  key={q.id}
                  className="quiz-q-box"
                  id={`quiz-q-${qIdx}`}
                  style={{
                    borderColor: isMissing
                      ? '#ef4444'
                      : isAnswered
                      ? '#10b981'
                      : undefined,
                    background: isMissing ? '#fff5f5' : undefined,
                  }}
                >
                  <div className="quiz-q-title">{q.question}</div>
                  <div className="quiz-options">
                    {q.options.map((opt, optIdx) => {
                      const selected = answers[qIdx] === optIdx;
                      return (
                        <label
                          key={optIdx}
                          className={`quiz-opt-label${selected ? ' selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name={`q_${qIdx}`}
                            value={optIdx}
                            checked={selected}
                            onChange={() => handleSelect(qIdx, optIdx)}
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: '20px',
              display: 'flex',
              gap: '12px',
              justifyContent: 'flex-end',
            }}
          >
            <button
              type="submit"
              className="btn-continue"
              id="quiz-submit-btn"
              disabled={isVerifying}
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '12px',
                fontSize: '1rem',
                background: '#dc2626',
                color: '#fff',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              {isVerifying
                ? '⏳ Verifying Assessment...'
                : 'Submit & Check Eligibility →'}
            </button>
          </div>
        </form>
      ) : (
        <div id="quiz-result-section" style={{ marginTop: '20px' }}>
          {result.isEligible ? (
            <div className="quiz-result-card pass">
              <div style={{ fontSize: '2.8rem', marginBottom: '8px' }}>🎉</div>
              <h3
                style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }}
              >
                CONGRATULATIONS!
              </h3>
              <p style={{ fontSize: '1rem', marginBottom: '12px' }}>
                You are fully <strong>ELIGIBLE</strong> to donate blood!
              </p>

              <div className="quiz-result-score">{result.marks} / 100 Marks</div>
              <div
                style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px' }}
              >
                Score: {result.marks}% (Threshold: &ge; 80% — PASSED)
              </div>

              <p
                style={{
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  color: '#065f46',
                  maxWidth: '480px',
                  margin: '0 auto 20px',
                }}
              >
                You answered <strong>{result.correctCount} out of 10</strong>{' '}
                questions correctly. Your health knowledge and clinical status meet
                standard donation guidelines.
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <Link
                  to="/become-a-donor"
                  onClick={onClose}
                  className="btn-continue"
                  style={{
                    display: 'inline-block',
                    textDecoration: 'none',
                    background: '#10b981',
                    color: '#fff',
                    padding: '12px 24px',
                    borderRadius: '10px',
                    fontWeight: 700,
                  }}
                >
                  Register as a Donor Now &rarr;
                </Link>
                <button
                  type="button"
                  id="review-answers-btn"
                  onClick={() => setShowReview((s) => !s)}
                  style={{
                    background: '#fff',
                    border: '1px solid #10b981',
                    color: '#065f46',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {showReview
                    ? 'Hide Explanations'
                    : `Review Answers (${result.correctCount}/10)`}
                </button>
              </div>
            </div>
          ) : (
            <div className="quiz-result-card fail">
              <div style={{ fontSize: '2.8rem', marginBottom: '8px' }}>⚠️</div>
              <h3
                style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }}
              >
                ELIGIBILITY NOT MET
              </h3>
              <p style={{ fontSize: '1rem', marginBottom: '12px' }}>
                You scored below the passing threshold of{' '}
                <strong>80 Marks</strong>.
              </p>

              <div className="quiz-result-score">{result.marks} / 100 Marks</div>
              <div
                style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '16px' }}
              >
                Score: {result.marks}% (Required: &ge; 80% — NOT PASSED)
              </div>

              <p
                style={{
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  color: '#991b1b',
                  maxWidth: '480px',
                  margin: '0 auto 20px',
                }}
              >
                You answered <strong>{result.correctCount} out of 10</strong>{' '}
                questions correctly. To ensure donor and patient safety, candidates
                must score at least 80 marks.
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  id="quiz-retry-btn"
                  onClick={handleRetry}
                  className="btn-continue"
                  style={{
                    background: '#dc2626',
                    color: '#fff',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '10px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  🔄 Retake Assessment Test
                </button>
                <button
                  type="button"
                  id="review-answers-btn"
                  onClick={() => setShowReview((s) => !s)}
                  style={{
                    background: '#fff',
                    border: '1px solid #dc2626',
                    color: '#991b1b',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {showReview ? 'Hide Explanations' : 'Review Explanations'}
                </button>
              </div>
            </div>
          )}

          {showReview && (
            <div id="quiz-review-container" style={{ marginTop: '20px' }}>
              <h4
                style={{
                  fontSize: '1.1rem',
                  marginBottom: '14px',
                  color: '#111827',
                  borderBottom: '1px solid #e5e7eb',
                  paddingBottom: '8px',
                }}
              >
                Detailed Question Review &amp; Explanations
              </h4>
              <div
                style={{
                  maxHeight: '40vh',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  paddingRight: '6px',
                }}
              >
                {result.reviewDetails.map((r) => (
                  <div
                    key={r.num}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '10px',
                      background: r.isCorrect ? '#f0fdf4' : '#fef2f2',
                      border: `1px solid ${r.isCorrect ? '#86efac' : '#fca5a5'}`,
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        color: '#111827',
                        marginBottom: '6px',
                      }}
                    >
                      {r.isCorrect ? '✅' : '❌'} {r.question}
                    </div>
                    <div style={{ fontSize: '0.83rem', marginBottom: '4px' }}>
                      Your choice: <strong>{r.userChoice}</strong>
                    </div>
                    {!r.isCorrect && (
                      <div
                        style={{
                          fontSize: '0.83rem',
                          color: '#059669',
                          marginBottom: '4px',
                        }}
                      >
                        Correct answer: <strong>{r.correctChoice}</strong>
                      </div>
                    )}
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: '#6b7280',
                        marginTop: '6px',
                        fontStyle: 'italic',
                      }}
                    >
                      💡 {r.explanation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function WhyDonatePage() {
  const { openModal, closeModal } = useOneDrop();
  const [openMyths, setOpenMyths] = useState({});

  useEffect(() => {
    document.title = 'Why Donate Blood? | One Drop Blood Bank';
  }, []);

  const toggleMyth = (idx) => {
    setOpenMyths((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleOpenQuiz = () => {
    openModal(
      '🩸 Blood Donor Eligibility Assessment',
      <EligibilityQuizModal onClose={closeModal} />,
      '640px'
    );
  };

  return (
    <div className="page-why-donate">
      <main>
        {/* ============ HERO ============ */}
        <header className="wd-hero">
          <div className="wd-hero-inner">
            <div className="wd-kicker">
              <span className="pulse-dot"></span>
              Why Donate Blood
            </div>
            <h1 className="wd-hero-title">
              Your Blood Can Be{' '}
              <span className="accent">Someone&rsquo;s Second Chance.</span>
            </h1>
            <p className="wd-hero-desc">
              One donation can help patients during emergencies, surgeries,
              serious illnesses, and other situations where blood is needed.
            </p>
            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <Link to="/become-a-donor" className="btn-white">
                Become a Donor
                <span className="arrow-circle">&rarr;</span>
              </Link>
              <a href="#eligibility" className="btn-outline">
                Check Eligibility
              </a>
            </div>
          </div>
        </header>

        {/* ============ WHY IMPORTANT ============ */}
        <section
          className="wd-section wd-reveal"
          id="why"
          aria-labelledby="why-heading"
        >
          <div className="wd-kicker">The Need</div>
          <h2 className="wd-heading" id="why-heading">
            Why Is Blood Donation Important?
          </h2>
          <p className="wd-sub">
            Hospitals rely on a steady, safe blood supply every single day.
            Here&rsquo;s why your contribution matters.
          </p>

          <div className="wd-grid-4">
            <article className="wd-card">
              <div className="wd-card-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  width="24"
                  height="24"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <h3>Emergency Care</h3>
              <p>
                Accidents and trauma cases often require immediate transfusions to
                stabilize patients.
              </p>
            </article>

            <article className="wd-card">
              <div className="wd-card-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  width="24"
                  height="24"
                >
                  <path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z" />
                </svg>
              </div>
              <h3>Major Surgeries</h3>
              <p>
                Complex procedures such as transplants and cardiac operations
                depend on ready blood supplies.
              </p>
            </article>

            <article className="wd-card">
              <div className="wd-card-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  width="24"
                  height="24"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" />
                </svg>
              </div>
              <h3>Chronic Illnesses</h3>
              <p>
                Patients with conditions like cancer or blood disorders often need
                regular transfusions.
              </p>
            </article>

            <article className="wd-card">
              <div className="wd-card-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  width="24"
                  height="24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h3>Disaster Readiness</h3>
              <p>
                A well-stocked blood bank keeps communities prepared for
                large-scale emergencies.
              </p>
            </article>
          </div>
        </section>

        {/* ============ ONE DONATION → COMPONENTS → PATIENTS ============ */}
        <section
          className="wd-section wd-reveal"
          aria-labelledby="flow-heading"
        >
          <div className="wd-kicker">How It&rsquo;s Used</div>
          <h2 className="wd-heading" id="flow-heading">
            One Donation Can Make a Difference
          </h2>
          <p className="wd-sub">
            A single donation is separated into components, so it can help more
            than one patient at a time.
          </p>

          <div className="wd-flow">
            <div className="wd-flow-stage origin">
              <div className="wd-flow-icon">
                <svg viewBox="0 0 24 24" fill="white" width="24" height="24">
                  <path d="M12 2s-6 8-6 13a6 6 0 0 0 12 0c0-5-6-13-6-13z" />
                </svg>
              </div>
              <h4>1 Donation</h4>
              <p>A single unit collected from one donor.</p>
            </div>

            <div className="wd-flow-arrow" aria-hidden="true"></div>

            <div className="wd-flow-stage">
              <div className="wd-components">
                <div className="wd-flow-stage" style={{ padding: '14px' }}>
                  <h4>Red Blood Cells</h4>
                  <p>Carry oxygen; used for trauma and surgery.</p>
                </div>
                <div className="wd-flow-stage" style={{ padding: '14px' }}>
                  <h4>Plasma</h4>
                  <p>Supports clotting and burn treatment.</p>
                </div>
                <div className="wd-flow-stage" style={{ padding: '14px' }}>
                  <h4>Platelets</h4>
                  <p>Essential for cancer and surgical patients.</p>
                </div>
              </div>
            </div>

            <div className="wd-flow-arrow" aria-hidden="true"></div>

            <div className="wd-flow-stage origin">
              <div className="wd-flow-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  width="24"
                  height="24"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h4>Multiple Patients</h4>
              <p>Each component can reach a different patient in need.</p>
            </div>
          </div>
        </section>

        {/* ============ BENEFITS ============ */}
        <section
          className="wd-section wd-reveal"
          aria-labelledby="benefits-heading"
        >
          <div className="wd-kicker">The Benefits</div>
          <h2 className="wd-heading" id="benefits-heading">
            Benefits of Donating Blood
          </h2>
          <p className="wd-sub">
            Donating blood supports the people around you and offers something
            back to you as well.
          </p>

          <div className="wd-benefits">
            <div className="wd-benefit-col">
              <h3>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  width="20"
                  height="20"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                For the Community
              </h3>
              <div className="wd-benefit-list">
                <div className="wd-benefit-item">
                  <span className="check">&#10003;</span> Helps maintain blood
                  supplies.
                </div>
                <div className="wd-benefit-item">
                  <span className="check">&#10003;</span> Supports hospitals during
                  emergencies.
                </div>
                <div className="wd-benefit-item">
                  <span className="check">&#10003;</span> Helps patients undergoing
                  treatment.
                </div>
                <div className="wd-benefit-item">
                  <span className="check">&#10003;</span> Contributes to
                  preparedness for emergencies and disasters.
                </div>
              </div>
            </div>

            <div className="wd-benefit-col">
              <h3>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                  width="20"
                  height="20"
                >
                  <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" />
                </svg>
                For the Donor
              </h3>
              <div className="wd-benefit-list">
                <div className="wd-benefit-item">
                  <span className="check">&#10003;</span> Encourages health
                  awareness.
                </div>
                <div className="wd-benefit-item">
                  <span className="check">&#10003;</span> Gives people an
                  opportunity to contribute to their community.
                </div>
                <div className="wd-benefit-item">
                  <span className="check">&#10003;</span> Provides the personal
                  satisfaction of helping someone in need.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ ELIGIBILITY ============ */}
        <section
          className="wd-section wd-reveal"
          id="eligibility"
          aria-labelledby="eligibility-heading"
        >
          <div className="wd-kicker">Getting Started</div>
          <h2 className="wd-heading" id="eligibility-heading">
            Who Can Donate?
          </h2>
          <p className="wd-sub">
            General eligibility guidelines for blood donation.
          </p>

          <div className="wd-eligibility">
            <div>
              <div className="wd-eligibility-list">
                <div className="wd-eligibility-item">
                  <span className="tick">&#10003;</span> Meeting the minimum age
                  requirement.
                </div>
                <div className="wd-eligibility-item">
                  <span className="tick">&#10003;</span> Meeting the minimum
                  weight requirement.
                </div>
                <div className="wd-eligibility-item">
                  <span className="tick">&#10003;</span> Being in generally good
                  health.
                </div>
                <div className="wd-eligibility-item">
                  <span className="tick">&#10003;</span> Passing the donor
                  screening process.
                </div>
                <div className="wd-eligibility-item">
                  <span className="tick">&#10003;</span> Meeting the specific
                  eligibility criteria of the blood donation center.
                </div>
              </div>
              <p className="wd-disclaimer">
                Note: exact age, weight, and health requirements can vary by
                country, region, and blood donation center. Always confirm the
                current criteria with your local center.
              </p>
            </div>

            <div className="wd-eligibility-visual">
              <div className="wd-flow-icon" style={{ background: '#dc2626' }}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  width="34"
                  height="34"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className="wd-note">
                <strong>Not Sure If You&apos;re Eligible?</strong>
                Our medical staff will screen you before donation, so you
                don&rsquo;t need to guess &mdash; just show up and ask.
              </div>
              <button
                className="wd-btn-primary"
                id="check-eligibility-btn"
                type="button"
                onClick={handleOpenQuiz}
              >
                Check Eligibility
                <span
                  className="arrow-circle"
                  style={{ background: '#fff', color: '#dc2626' }}
                >
                  &rarr;
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* ============ MYTH VS FACT ============ */}
        <section
          className="wd-section wd-reveal"
          aria-labelledby="myths-heading"
        >
          <div className="wd-kicker">Set The Record Straight</div>
          <h2 className="wd-heading" id="myths-heading">
            Myth vs Fact
          </h2>
          <p className="wd-sub">
            Tap a card to reveal the fact behind the myth.
          </p>

          <div className="wd-myths">
            {MYTHS.map((item, idx) => (
              <div
                key={idx}
                className={`wd-myth-card${openMyths[idx] ? ' open' : ''}`}
                onClick={() => toggleMyth(idx)}
              >
                <span className="wd-myth-label myth">Myth</span>
                <p>{item.myth}</p>
                <div className="wd-myth-fact">
                  <span className="wd-myth-label fact">Fact</span>
                  <p>{item.fact}</p>
                </div>
                <div className="wd-myth-hint">Tap to reveal the fact</div>
              </div>
            ))}
          </div>
        </section>

        {/* ============ DONOR STORIES ============ */}
        <section
          className="wd-section wd-reveal"
          aria-labelledby="stories-heading"
        >
          <div className="wd-kicker">Testimonials</div>
          <h2 className="wd-heading" id="stories-heading">
            Real People. Real Impact.
          </h2>
          <p className="wd-sub">
            Hear from a few of the people who have donated.
          </p>

          <div className="wd-stories-grid">
            <article className="wd-story-card">
              <div className="wd-quote-mark">&ldquo;</div>
              <p className="wd-quote">
                I donated for the first time because someone in my family needed
                blood. Now I donate regularly.
              </p>
              <div className="wd-story-person">
                <div className="wd-avatar">R</div>
                <div>
                  <div className="name">Rahul</div>
                  <div className="role">Regular Donor</div>
                </div>
              </div>
            </article>

            <article className="wd-story-card">
              <div className="wd-quote-mark">&ldquo;</div>
              <p className="wd-quote">
                A few minutes of my time could mean another person&rsquo;s
                tomorrow.
              </p>
              <div className="wd-story-person">
                <div className="wd-avatar">S</div>
                <div>
                  <div className="name">Sana</div>
                  <div className="role">First-Time Donor</div>
                </div>
              </div>
            </article>

            <article className="wd-story-card">
              <div className="wd-quote-mark">&ldquo;</div>
              <p className="wd-quote">
                Seeing how quickly the process was made it easy to make it a
                habit every few months.
              </p>
              <div className="wd-story-person">
                <div className="wd-avatar">A</div>
                <div>
                  <div className="name">Amit</div>
                  <div className="role">Regular Donor</div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ============ FINAL CTA ============ */}
        <section className="wd-cta" aria-labelledby="cta-heading">
          <h2 id="cta-heading">Ready to Make a Difference?</h2>
          <p>
            Your decision to donate could help someone get another chance at
            life.
          </p>
          <Link to="/become-a-donor" className="wd-cta-btn">
            <svg viewBox="0 0 24 24" fill="#7f1d1d" width="18" height="18">
              <path d="M12 2s-6 8-6 13a6 6 0 0 0 12 0c0-5-6-13-6-13z" />
            </svg>
            Donate Now
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
