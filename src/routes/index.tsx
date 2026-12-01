import { useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCopy,
  Leaf,
  Pause,
  Volume2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  buildSummaryText,
  calculateExamScore,
  EXAM_QUESTIONS,
  getUnansweredItemIds,
  STORAGE_KEY,
  type SavedSubmission,
} from "@/lib/cesc-exam";

type TextSize = "standard" | "large" | "xlarge";
type ReadingTheme = "white" | "cream" | "contrast";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CESC Lesson 3 Assessment | Accessible Online Exam" },
      {
        name: "description",
        content:
          "Complete the 10-item Community Engagement, Solidarity, and Citizenship Lesson 3 assessment with accessible reading controls and a saved submission record.",
      },
      { property: "og:title", content: "CESC Lesson 3 Assessment" },
      {
        property: "og:description",
        content: "An accessible, single-attempt assessment on community engagement, solidarity, and citizenship.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AssessmentPage,
});

export function AssessmentPage() {
  const [studentName, setStudentName] = useState("");
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [explanations, setExplanations] = useState<Record<number, string>>({});
  const [lockedItems, setLockedItems] = useState<Record<number, boolean>>({});
  const [submittedRecord, setSubmittedRecord] = useState<SavedSubmission | null>(null);
  const [textSize, setTextSize] = useState<TextSize>("standard");
  const [theme, setTheme] = useState<ReadingTheme>("white");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copied, setCopied] = useState(false);
  const [warningMsg, setWarningMsg] = useState("");

  const currentQuestion = EXAM_QUESTIONS[currentIndex];

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSubmittedRecord(JSON.parse(raw) as SavedSubmission);
      }
    } catch {
      // Ignore storage read errors so the assessment remains usable.
    }
  }, []);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    stopSpeech();
    setWarningMsg("");
  }, [currentIndex, started, submittedRecord, stopSpeech]);

  const handleReadAloud = () => {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      typeof SpeechSynthesisUtterance === "undefined"
    ) {
      setWarningMsg("Text-to-speech is not supported in this browser.");
      return;
    }

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    if (!currentQuestion) return;
    const optionsText = currentQuestion.options
      .map((option) => `Option ${option.key}: ${option.text}`)
      .join(". ");
    const fullText = `Question ${currentIndex + 1} of ${EXAM_QUESTIONS.length}. ${currentQuestion.stimulusTitle}. Scenario: ${currentQuestion.scenario}. Question: ${currentQuestion.question}. ${optionsText}`;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleLockAndAdvance = () => {
    if (!currentQuestion) return;
    const chosen = selectedAnswers[currentQuestion.id];
    if (!chosen) {
      setWarningMsg("Please select an answer option before locking and continuing.");
      return;
    }

    setLockedItems((previous) => ({ ...previous, [currentQuestion.id]: true }));
    setWarningMsg("");

    if (currentIndex < EXAM_QUESTIONS.length - 1) {
      setCurrentIndex((previous) => previous + 1);
    }
  };

  const handleFinalSubmit = () => {
    if (!currentQuestion) return;
    const unanswered = getUnansweredItemIds(selectedAnswers);
    if (unanswered.length > 0) {
      setWarningMsg(
        `Please answer all items before final submission. Unanswered item(s): ${unanswered
          .map((id) => `#${id}`)
          .join(", ")}.`,
      );
      return;
    }

    setLockedItems((previous) => ({ ...previous, [currentQuestion.id]: true }));
    const record: SavedSubmission = {
      studentName: studentName.trim() || "Anonymous Student",
      submittedAt: new Date().toLocaleString(),
      score: calculateExamScore(selectedAnswers),
      selectedAnswers,
      explanations,
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Keep the result visible even when browser storage is unavailable.
    }

    setSubmittedRecord(record);
  };

  const handleCopySummary = async (record: SavedSubmission) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(buildSummaryText(record));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setWarningMsg("Unable to copy automatically. Select and copy the submission text below.");
    }
  };

  if (!currentQuestion) return null;

  const isCurrentLocked = Boolean(lockedItems[currentQuestion.id]);
  const themeClass = `assessment-theme-${theme}`;
  const textSizeClass = `assessment-text-${textSize}`;

  return (
    <div className={`assessment-app ${themeClass} ${textSizeClass} min-h-screen`}>
      <header className="assessment-header border-b">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3">
            <span className="assessment-mark" aria-hidden="true">
              <Leaf />
            </span>
            <div>
              <p className="font-semibold">CESC Accessible Online Assessment</p>
              <p className="text-sm assessment-muted">
                Single attempt <span aria-hidden="true">·</span> Suggested 15 minutes <span aria-hidden="true">·</span> No timer
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="assessment-control-group" role="group" aria-label="Text size">
              <span className="assessment-control-label">Text</span>
              {(["standard", "large", "xlarge"] as TextSize[]).map((size) => (
                <Button
                  key={size}
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-pressed={textSize === size}
                  onClick={() => setTextSize(size)}
                  className={`assessment-segment ${textSize === size ? "is-active" : ""}`}
                >
                  {size === "xlarge" ? "XL" : size}
                </Button>
              ))}
            </div>

            <div className="assessment-control-group" role="group" aria-label="Reading theme">
              <span className="assessment-control-label">Theme</span>
              {(["white", "cream", "contrast"] as ReadingTheme[]).map((mode) => (
                <Button
                  key={mode}
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-pressed={theme === mode}
                  onClick={() => setTheme(mode)}
                  className={`assessment-segment ${theme === mode ? "is-active" : ""}`}
                >
                  {mode === "contrast" ? "Contrast" : mode}
                </Button>
              ))}
            </div>

            {started && !submittedRecord && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={isSpeaking}
                onClick={handleReadAloud}
                className="assessment-utility-button"
              >
                {isSpeaking ? <Pause aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
                {isSpeaking ? "Stop reading" : "Read aloud"}
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="assessment-shell mx-auto max-w-4xl px-4 py-8 md:px-8 md:py-12">
        {submittedRecord ? (
          <section className="assessment-panel space-y-7" aria-labelledby="summary-title">
            <div className="assessment-panel-heading">
              <p className="assessment-kicker">Exam completed · Retakes disabled on this browser</p>
              <h1 id="summary-title" className="font-display text-3xl font-semibold md:text-4xl">
                Official assessment summary
              </h1>
              <p className="mt-3 assessment-muted">
                Examinee: <strong className="assessment-ink">{submittedRecord.studentName}</strong>
                <span aria-hidden="true"> · </span>Submitted: <strong className="assessment-ink">{submittedRecord.submittedAt}</strong>
                <span aria-hidden="true"> · </span>Score: <strong className="assessment-ink">{submittedRecord.score} out of {EXAM_QUESTIONS.length}</strong>
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold">Submission record</h2>
                <Button type="button" onClick={() => handleCopySummary(submittedRecord)} className="assessment-primary-button">
                  {copied ? <Check aria-hidden="true" /> : <ClipboardCopy aria-hidden="true" />}
                  {copied ? "Copied to clipboard" : "Copy responses"}
                </Button>
              </div>
              <Textarea
                readOnly
                rows={12}
                aria-label="Submission record text"
                value={buildSummaryText(submittedRecord)}
                className="assessment-record-text"
              />
              <p className="sr-only" role="status" aria-live="polite">
                {copied ? "Submission record copied." : warningMsg}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold">Item-by-item record</h2>
              <div className="space-y-3">
                {EXAM_QUESTIONS.map((item, index) => {
                  const chosen = submittedRecord.selectedAnswers[item.id];
                  const isCorrect = chosen === item.correctAnswer;
                  return (
                    <article key={item.id} className="assessment-result-row">
                      <p className="font-semibold">
                        Item {index + 1} (Original Test #{item.originalNumber}): {item.question}
                      </p>
                      <p className="mt-2">
                        Selected answer: <strong>{chosen || "None"}</strong> <span aria-hidden="true">·</span> Answer key: <strong>{item.correctAnswer}</strong> ({isCorrect ? "Correct" : "Incorrect"})
                      </p>
                      <p className="mt-2 assessment-muted">
                        <strong className="assessment-ink">Brief explanation:</strong>{" "}
                        {submittedRecord.explanations[item.id]?.trim() || "No written explanation entered."}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ) : !started ? (
          <section className="assessment-panel space-y-7" aria-labelledby="welcome-title">
            <div className="assessment-panel-heading">
              <p className="assessment-kicker">Lesson 3 · Online assessment</p>
              <h1 id="welcome-title" className="font-display max-w-3xl text-3xl font-semibold md:text-5xl">
                Community Engagement, Solidarity, and Citizenship
              </h1>
              <p className="mt-4 assessment-muted">
                10 scenario-based items <span aria-hidden="true">·</span> Single attempt <span aria-hidden="true">·</span> No countdown timer
              </p>
            </div>

            <div className="assessment-guidance">
              <h2 className="font-semibold">Exam and accessibility guidelines</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li><strong>Confirmed answers are final.</strong> Each item locks when you continue; earlier responses cannot be changed.</li>
                <li><strong>One attempt per browser.</strong> After submission, your result is saved in this browser and retakes are disabled.</li>
                <li>There is no countdown. Adjust text size or reading theme at any time, or listen to questions with Read aloud.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <label htmlFor="examinee-name" className="block font-medium">Full name or student identifier</label>
              <Input
                id="examinee-name"
                type="text"
                autoComplete="name"
                value={studentName}
                onChange={(event) => setStudentName(event.target.value)}
                placeholder="Enter your name"
                className="assessment-input"
              />
            </div>

            <Button type="button" onClick={() => setStarted(true)} size="lg" className="assessment-primary-button">
              Start single-attempt exam <ArrowRight aria-hidden="true" />
            </Button>
          </section>
        ) : (
          <section className="assessment-panel space-y-6" aria-labelledby="question-title">
            <div className="assessment-progress-heading">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">Question {currentIndex + 1} of {EXAM_QUESTIONS.length}</span>
                <span className="assessment-muted">
                  {currentQuestion.stimulusTitle} <span aria-hidden="true">·</span> {isCurrentLocked ? "Answer locked" : "In progress"}
                </span>
              </div>
              <progress
                className="assessment-progress mt-3"
                aria-label="Assessment progress"
                value={currentIndex + 1}
                max={EXAM_QUESTIONS.length}
              />
            </div>

            <div className="assessment-scenario">
              <p className="assessment-kicker">Community scenario</p>
              <p className="mt-2">{currentQuestion.scenario}</p>
            </div>

            <h1 id="question-title" className="font-display text-2xl font-semibold md:text-3xl">
              {currentQuestion.question}
            </h1>

            <RadioGroup
              value={selectedAnswers[currentQuestion.id] ?? ""}
              onValueChange={(value) =>
                setSelectedAnswers((previous) => ({ ...previous, [currentQuestion.id]: value }))
              }
              disabled={isCurrentLocked}
              aria-label="Answer choices"
              className="assessment-options"
            >
              {currentQuestion.options.map((option) => {
                const isSelected = selectedAnswers[currentQuestion.id] === option.key;
                return (
                  <label
                    key={option.key}
                    className={`assessment-option ${isSelected ? "is-selected" : ""} ${isCurrentLocked ? "is-locked" : ""}`}
                  >
                    <RadioGroupItem value={option.key} aria-label={`${option.key}. ${option.text}`} className="assessment-radio" />
                    <span className="assessment-option-key" aria-hidden="true">{option.key}</span>
                    <span>{option.text}</span>
                  </label>
                );
              })}
            </RadioGroup>

            <div className="space-y-2 pt-1">
              <label htmlFor="brief-explanation" className="block font-semibold">
                Brief explanation <span className="assessment-muted font-normal">(1–2 sentences)</span>
              </label>
              <p className="text-sm assessment-muted">
                Explain why your choice fits the scenario. You can type or use your device’s voice-to-text feature.
              </p>
              <Textarea
                id="brief-explanation"
                rows={3}
                disabled={isCurrentLocked}
                value={explanations[currentQuestion.id] ?? ""}
                onChange={(event) =>
                  setExplanations((previous) => ({ ...previous, [currentQuestion.id]: event.target.value }))
                }
                placeholder="Write a short sentence explaining your reasoning..."
                className="assessment-input"
              />
            </div>

            {warningMsg && <p className="assessment-warning" role="alert">{warningMsg}</p>}

            <div className="assessment-navigation">
              <Button
                type="button"
                variant="outline"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((previous) => Math.max(0, previous - 1))}
                className="assessment-secondary-button"
              >
                <ArrowLeft aria-hidden="true" /> Review previous
              </Button>

              {currentIndex < EXAM_QUESTIONS.length - 1 ? (
                <Button type="button" onClick={handleLockAndAdvance} className="assessment-primary-button">
                  Confirm &amp; next question <ArrowRight aria-hidden="true" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleFinalSubmit}
                  className="assessment-submit-button"
                >
                  Confirm &amp; submit exam <Check aria-hidden="true" />
                </Button>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
