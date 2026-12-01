# Thoughtful Community Voices

import React, { useState, useEffect } from "react";



interface QuestionItem {

  id: number;

  originalNumber: number;

  stimulusTitle: string;

  scenario: string;

  question: string;

  options: { key: string; text: string }[];

  correctAnswer: string;

}



const STORAGE_KEY = "cesc_lesson3_exam_completed_v1";



const EXAM_QUESTIONS: QuestionItem[] = [

  {

    id: 1,

    originalNumber: 2,

    stimulusTitle: "Stimulus 1: The Suburban Transition",

    scenario:

      "Barangay San Jose has transformed over the past decade from a small farming community into a commercial hub near an industrial zone. While native residents value traditional agrarian practices and strong inter-family bonds, incoming factory workers and professionals prioritize accessibility, security, and municipal services.",

    question:

      "Which perspective views Barangay San Jose primarily as a network of social interactions, shared norms, and values built through daily relationships among residents?",

    options: [

      { key: "A", text: "Institutional Perspective" },

      { key: "B", text: "Social Science Perspective" },

      { key: "C", text: "Civil Society Perspective" },

      { key: "D", text: "Grassroots Level Perspective" },

    ],

    correctAnswer: "B",

  },

  {

    id: 2,

    originalNumber: 4,

    stimulusTitle: "Stimulus 1: The Suburban Transition",

    scenario:

      "A local non-governmental organization intends to launch a community development project in Barangay San Jose to bridge native residents and incoming factory workers.",

    question:

      "If the organization wants to foster a sense of shared identity and willingness to contribute to the common good among both groups, which initiative would be most effective?",

    options: [

      { key: "A", text: "Hosting an exclusive forum for factory workers to address housing concerns." },

      { key: "B", text: "Setting up separate civic centers for native residents and factory employees." },

      { key: "C", text: "Conducting a heritage and livelihood fair organized jointly by native residents and new workers." },

      { key: "D", text: "Asking municipal leaders to mandate community service hours for all new residents." },

    ],

    correctAnswer: "C",

  },

  {

    id: 3,

    originalNumber: 6,

    stimulusTitle: "Stimulus 2: A Tale of Two Barangays",

    scenario:

      "Barangay Maligaya is a tightly-knit rural fishing village where governance relies on traditional elder councils and informal neighborhood networks (bayanihan). In contrast, Barangay Metro Heights is an urbanized gated subdivision managed strictly through a formal Homeowners Association (HOA) and private contractors.",

    question:

      "Evaluate the functional effectiveness of Barangay Metro Heights' HOA structure versus Barangay Maligaya's informal networks in responding to an abrupt natural disaster.",

    options: [

      { key: "A", text: "Informal networks always fail during disasters because they lack financial reserves." },

      { key: "B", text: "Formal HOA structures are always superior because private contractors do not require community cooperation." },

      { key: "C", text: "Informal networks enable rapid, highly empathetic mutual assistance (bayanihan), whereas formal HOAs provide structured resource mobilization and clear lines of administrative accountability." },

      { key: "D", text: "Both community structures react identically regardless of social relationships or institutional organization." },

    ],

    correctAnswer: "C",

  },

  {

    id: 4,

    originalNumber: 8,

    stimulusTitle: "Stimulus 2: A Tale of Two Barangays",

    scenario:

      "Community planners are designing social intervention programs across diverse neighborhoods with distinct cultural, socio-economic, and governance structures.",

    question:

      "Why is recognizing diversities within communities essential before implementing social intervention programs?",

    options: [

      { key: "A", text: "It allows organizers to select a single dominant group to represent the entire community." },

      { key: "B", text: "It ensures interventions address unique cultural, socio-economic, and structural needs without marginalizing subgroups." },

      { key: "C", text: "It guarantees that external funding will be doubled by central agencies." },

      { key: "D", text: "It eliminates the need for formal community consultations and surveys." },

    ],

    correctAnswer: "B",

  },

  {

    id: 5,

    originalNumber: 10,

    stimulusTitle: "Stimulus 2: A Tale of Two Barangays",

    scenario:

      "Different groups and leaders within a barangay participate in local decision-making processes and guide collective community initiatives.",

    question:

      "In community dynamics, what term refers to the capacity of individuals or groups to influence decision-making processes and direct community actions?",

    options: [

      { key: "A", text: "Social Mobility" },

      { key: "B", text: "Community Power" },

      { key: "C", text: "Social Stratification" },

      { key: "D", text: "Structural Functionalism" },

    ],

    correctAnswer: "B",

  },

  {

    id: 6,

    originalNumber: 12,

    stimulusTitle: "Stimulus 3: The River Clean-Up Project",

    scenario:

      "A river passing through Barangay Mabini has become heavily polluted due to domestic waste dumping and factory runoffs. A coalition of youth groups, local vendors, and academic researchers organized a project to restore the waterway.",

    question:

      "Which term describes the process of working collaboratively with and through groups of people affiliated by geographic proximity, special interest, or similar situations to address issues affecting their well-being?",

    options: [

      { key: "A", text: "Civil Disobedience" },

      { key: "B", text: "Institutionalization" },

      { key: "C", text: "Community Engagement" },

      { key: "D", text: "Social Stratification" },

    ],

    correctAnswer: "C",

  },

  {

    id: 7,

    originalNumber: 14,

    stimulusTitle: "Stimulus 3: The River Clean-Up Project",

    scenario:

      "An individual resident of Barangay Mabini decides to volunteer and participate actively in the local river restoration and cleanup project.",

    question:

      "How does the interrelationship of self and community manifest in an individual's decision to join the river cleanup?",

    options: [

      { key: "A", text: "Personal well-being and health are isolated from the environmental state of the surrounding community." },

      { key: "B", text: "Joining the river cleanup is purely an act of self-sacrifice with no personal benefit." },

      { key: "C", text: "Community action functions independently of individual actions and choices." },

      { key: "D", text: "The individual recognizes that personal health and quality of life are directly tied to the collective health and environmental integrity of the community." },

    ],

    correctAnswer: "D",

  },

  {

    id: 8,

    originalNumber: 16,

    stimulusTitle: "Stimulus 4: Youth for Climate Resiliency",

    scenario:

      "Typhoons frequently cause flash floods in low-income coastal settlements, destroying homes and informal livelihoods. High school students initiated a tree-planting, flood-warning, and municipal advocacy campaign.",

    question:

      "Synthesize the role of youth, solidarity, and advocacy to formulate a comprehensive framework for a youth-led community action initiative addressing plastic waste in coastal areas. Which proposal represents the most integrative framework?",

    options: [

      { key: "A", text: "A single-day beach cleanup drive funded by external donors without local participation." },

      { key: "B", text: "An online awareness petition targeting international audiences without local action." },

      { key: "C", text: "A municipal ordinance banning all plastics without providing alternative livelihoods for local store owners." },

      { key: "D", text: "An integrated program combining community-wide waste sorting, youth-led policy lobbying at the barangay council, and establishing a circular eco-brick livelihood model." },

    ],

    correctAnswer: "D",

  },

  {

    id: 9,

    originalNumber: 18,

    stimulusTitle: "Stimulus 4: Youth for Climate Resiliency",

    scenario:

      "High school students successfully organize and document a local disaster-resilience and climate advocacy initiative in their coastal community.",

    question:

      "How can the students' local disaster-resilience project contribute to broader national and global community development?",

    options: [

      { key: "A", text: "By keeping their methods secret to prevent other communities from copying their model." },

      { key: "B", text: "By sharing data, best practices, and advocacy models through youth networks to inspire similar grassroots actions nationwide and globally." },

      { key: "C", text: "By demanding that international climate agencies handle all local flood operations." },

      { key: "D", text: "By focusing exclusively on local youth recreational events rather than climate risks." },

    ],

    correctAnswer: "B",

  },

  {

    id: 10,

    originalNumber: 20,

    stimulusTitle: "Stimulus 4: Youth for Climate Resiliency",

    scenario:

      "Communities across different regions and countries face shared environmental and climate risks that require coordinated mutual support.",

    question:

      "Which sociopolitical process involves expressing mutual support across geographical, sectoral, and national boundaries to address global challenges such as climate change?",

    options: [

      { key: "A", text: "Localism" },

      { key: "B", text: "Cultural Isolationism" },

      { key: "C", text: "Global Solidarity" },

      { key: "D", text: "Assimilation" },

    ],

    correctAnswer: "C",

  },

];



type TextSize = "standard" | "large" | "xlarge";

type ReadingTheme = "white" | "cream" | "contrast";



interface SavedSubmission {

  studentName: string;

  submittedAt: string;

  score: number;

  selectedAnswers: Record<number, string>;

  explanations: Record<number, string>;

}



export default function App() {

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

  const isCurrentLocked = Boolean(lockedItems[currentQuestion.id]);



  useEffect(() => {

    try {

      const raw = localStorage.getItem(STORAGE_KEY);

      if (raw) {

        const parsed: SavedSubmission = JSON.parse(raw);

        setSubmittedRecord(parsed);

      }

    } catch {

      // Ignore storage read errors

    }

  }, []);



  const stopSpeech = () => {

    if (typeof window !== "undefined" && "speechSynthesis" in window) {

      window.speechSynthesis.cancel();

    }

    setIsSpeaking(false);

  };



  useEffect(() => {

    stopSpeech();

    setWarningMsg("");

  }, [currentIndex, started, submittedRecord]);



  const handleReadAloud = () => {

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {

      alert("Text-to-speech is not supported in this browser.");

      return;

    }



    if (isSpeaking) {

      stopSpeech();

      return;

    }



    const optionsText = currentQuestion.options

      .map((opt) => `Option ${opt.key}: ${opt.text}`)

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



  const themeClasses = {

    white: {

      page: "bg-slate-50 text-slate-900",

      card: "bg-white border-slate-200 text-slate-900",

      scenario: "bg-slate-100 border-slate-300 text-slate-800",

      optionDefault: "bg-white border-slate-300 hover:border-slate-500 text-slate-900",

      optionSelected: "bg-slate-900 border-slate-900 text-white",

      input: "bg-white border-slate-300 text-slate-900",

      muted: "text-slate-600",

    },

    cream: {

      page: "bg-[#FBF7EE] text-[#22201C]",

      card: "bg-[#FFFDF8] border-[#DFD6C3] text-[#22201C]",

      scenario: "bg-[#F4ECDC] border-[#D8CCB4] text-[#22201C]",

      optionDefault: "bg-[#FFFDF8] border-[#D5C9B2] hover:border-[#8C7E66] text-[#22201C]",

      optionSelected: "bg-[#3B3326] border-[#3B3326] text-[#FFFDF8]",

      input: "bg-[#FFFDF8] border-[#D5C9B2] text-[#22201C]",

      muted: "text-[#5C5447]",

    },

    contrast: {

      page: "bg-black text-yellow-300",

      card: "bg-neutral-950 border-yellow-400 text-yellow-300",

      scenario: "bg-neutral-900 border-yellow-400 text-white",

      optionDefault: "bg-neutral-950 border-yellow-400 hover:bg-neutral-900 text-yellow-300",

      optionSelected: "bg-yellow-300 border-yellow-300 text-black font-bold",

      input: "bg-neutral-950 border-yellow-400 text-white",

      muted: "text-yellow-200",

    },

  }[theme];



  const textClasses = {

    standard: "text-base leading-relaxed",

    large: "text-lg leading-loose",

    xlarge: "text-xl leading-loose",

  }[textSize];



  const handleLockAndAdvance = () => {

    const chosen = selectedAnswers[currentQuestion.id];

    if (!chosen) {

      setWarningMsg("Please select an answer option before locking and continuing.");

      return;

    }



    setLockedItems((prev) => ({ ...prev, [currentQuestion.id]: true }));

    setWarningMsg("");



    if (currentIndex < EXAM_QUESTIONS.length - 1) {

      setCurrentIndex((prev) => prev + 1);

    }

  };



  const handleFinalSubmit = () => {

    const unanswered = EXAM_QUESTIONS.filter((q) => !selectedAnswers[q.id]);

    if (unanswered.length > 0) {

      setWarningMsg(

        `Please answer all items before final submission. Unanswered item(s): ${unanswered

          .map((q) => `#${q.id}`)

          .join(", ")}.`

      );

      return;

    }



    const score = EXAM_QUESTIONS.reduce((total, item) => {

      return selectedAnswers[item.id] === item.correctAnswer ? total + 1 : total;

    }, 0);



    const record: SavedSubmission = {

      studentName: studentName.trim() || "Anonymous Student",

      submittedAt: new Date().toLocaleString(),

      score,

      selectedAnswers,

      explanations,

    };



    try {

      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));

    } catch {

      // Ignore storage write errors

    }



    setSubmittedRecord(record);

  };



  const buildSummaryText = (rec: SavedSubmission) => {

    const lines = [

      "COMMUNITY ENGAGEMENT, SOLIDARITY, AND CITIZENSHIP (CESC) - LESSON 3 EXAM RECORD",

      `Examinee: ${rec.studentName}`,

      `Submitted At: ${rec.submittedAt}`,

      `Multiple-Choice Score: ${rec.score} / ${EXAM_QUESTIONS.length}`,

      "------------------------------------------------------------",

    ];



    EXAM_QUESTIONS.forEach((q, idx) => {

      const chosen = rec.selectedAnswers[q.id] || "No answer selected";

      const reason = rec.explanations[q.id]?.trim() || "No written explanation provided";

      lines.push(

        `Item ${idx + 1} (Mock Test #${q.originalNumber}): Selected ${chosen} (Key: ${q.correctAnswer})`,

        `Brief Explanation: ${reason}`,

        ""

      );

    });



    return lines.join("\n");

  };



  const handleCopySummary = async (rec: SavedSubmission) => {

    try {

      await navigator.clipboard.writeText(buildSummaryText(rec));

      setCopied(true);

      setTimeout(() => setCopied(false), 3000);

    } catch {

      alert("Unable to copy automatically. Please select and copy the text box below.");

    }

  };



  return (

    <div className={`min-h-screen transition-colors duration-150 ${themeClasses.page} ${textClasses}`}>

      {/* Accessibility Toolbar */}

      <header className={`border-b px-4 py-3 ${themeClasses.card}`}>

        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-3">

          <div>

            <p className="font-semibold tracking-tight">

              CESC Accessible Online Assessment

            </p>

            <p className={`text-xs ${themeClasses.muted}`}>

              Single-Attempt Exam Mode • Suggested Duration: 15 Minutes • No Countdown Timer

            </p>

          </div>



          <div className="flex flex-wrap items-center gap-2 text-sm">

            {/* Text Size Control */}

            <div className="flex items-center border rounded-md overflow-hidden border-current">

              <span className="px-2 py-1 text-xs font-medium opacity-80">Text:</span>

              {(["standard", "large", "xlarge"] as TextSize[]).map((size) => (

                <button

                  key={size}

                  type="button"

                  onClick={() => setTextSize(size)}

                  className={`px-2.5 py-1 text-xs font-medium capitalize cursor-pointer ${

                    textSize === size ? "underline font-bold" : "opacity-75"

                  }`}

                >

                  {size === "xlarge" ? "XL" : size}

                </button>

              ))}

            </div>



            {/* Reading Theme Control */}

            <div className="flex items-center border rounded-md overflow-hidden border-current">

              <span className="px-2 py-1 text-xs font-medium opacity-80">Theme:</span>

              {(["white", "cream", "contrast"] as ReadingTheme[]).map((mode) => (

                <button

                  key={mode}

                  type="button"

                  onClick={() => setTheme(mode)}

                  className={`px-2.5 py-1 text-xs font-medium capitalize cursor-pointer ${

                    theme === mode ? "underline font-bold" : "opacity-75"

                  }`}

                >

                  {mode}

                </button>

              ))}

            </div>



            {/* Read Aloud Control */}

            {started && !submittedRecord && (

              <button

                type="button"

                onClick={handleReadAloud}

                className="px-3 py-1.5 rounded-md border border-current text-xs font-semibold cursor-pointer"

              >

                {isSpeaking ? "Stop Reading" : "Read Aloud"}

              </button>

            )}

          </div>

        </div>

      </header>



      {/* Main Content Container */}

      <main className="max-w-3xl mx-auto px-4 py-8">

        {submittedRecord ? (

          <section className={`border rounded-lg p-6 md:p-8 space-y-6 ${themeClasses.card}`}>

            <div className="border-b pb-4">

              <p className="text-xs font-bold uppercase tracking-wider opacity-75">

                Exam Completed • Retakes Disabled on This Browser

              </p>

              <h2 className="text-2xl font-bold mt-1">Official Assessment Summary</h2>

              <p className={`mt-1 ${themeClasses.muted}`}>

                Examinee: <strong>{submittedRecord.studentName}</strong> • Submitted:{" "}

                <strong>{submittedRecord.submittedAt}</strong> • Score:{" "}

                <strong>

                  {submittedRecord.score} out of {EXAM_QUESTIONS.length}

                </strong>

              </p>

            </div>



            <div className="space-y-3">

              <div className="flex flex-wrap items-center justify-between gap-2">

                <p className="font-semibold">Submission Record (Copy or Screenshot for Submission):</p>

                <button

                  type="button"

                  onClick={() => handleCopySummary(submittedRecord)}

                  className="px-4 py-2 rounded-md bg-slate-900 text-white text-sm font-semibold cursor-pointer"

                >

                  {copied ? "Copied to Clipboard" : "Copy Responses"}

                </button>

              </div>

              <textarea

                readOnly

                rows={12}

                value={buildSummaryText(submittedRecord)}

                className={`w-full p-3 rounded-md border font-mono text-sm ${themeClasses.input}`}

              />

            </div>



            <div className="space-y-4">

              <h3 className="text-lg font-bold">Item-by-Item Record</h3>

              {EXAM_QUESTIONS.map((item, idx) => {

                const chosen = submittedRecord.selectedAnswers[item.id];

                const isCorrect = chosen === item.correctAnswer;

                return (

                  <div key={item.id} className={`p-4 rounded-md border space-y-2 ${themeClasses.scenario}`}>

                    <p className="font-semibold">

                      Item {idx + 1} (Original Test #{item.originalNumber}): {item.question}

                    </p>

                    <p>

                      Selected Answer: <strong>{chosen || "None"}</strong> | Answer Key:{" "}

                      <strong>{item.correctAnswer}</strong> ({isCorrect ? "Correct" : "Incorrect"})

                    </p>

                    <p className={themeClasses.muted}>

                      <strong>Brief Explanation:</strong>{" "}

                      {submittedRecord.explanations[item.id]?.trim() || "No written explanation entered."}

                    </p>

                  </div>

                );

              })}

            </div>

          </section>

        ) : !started ? (

          <section className={`border rounded-lg p-6 md:p-8 space-y-5 ${themeClasses.card}`}>

            <h1 className="text-2xl font-bold">

              Community Engagement, Solidarity, and Citizenship (CESC)

            </h1>

            <p className={themeClasses.muted}>

              <strong>Exam Rules:</strong> 10 Scenario-Based Items • Single Attempt Only • No Countdown Timer

            </p>

            <div className={`p-4 rounded-md border space-y-2 ${themeClasses.scenario}`}>

              <p className="font-semibold">Exam & Accessibility Guidelines:</p>

              <ul className="list-disc pl-5 space-y-1">

                <li>

                  <strong>Answers are final once confirmed:</strong> When you confirm an answer to move forward, that item locks so you cannot change prior responses.

                </li>

                <li>

                  <strong>One attempt per browser:</strong> Once you submit the exam, retakes are disabled on this browser and your final summary is displayed.

                </li>

                <li>There is no live countdown timer. Use the top toolbar anytime to adjust text size, reading theme, or <strong>Read Aloud</strong>.</li>

              </ul>

            </div>



            <div className="space-y-2">

              <label htmlFor="examinee-name" className="block font-medium">

                Full Name or Student Identifier:

              </label>

              <input

                id="examinee-name"

                type="text"

                value={studentName}

                onChange={(e) => setStudentName(e.target.value)}

                placeholder="Enter your name"

                className={`w-full px-3.5 py-2.5 rounded-md border ${themeClasses.input}`}

              />

            </div>



            <button

              type="button"

              onClick={() => setStarted(true)}

              className="px-6 py-3 rounded-md bg-slate-900 text-white font-semibold cursor-pointer hover:opacity-90"

            >

              Start Single-Attempt Exam

            </button>

          </section>

        ) : (

          <section className={`border rounded-lg p-6 md:p-8 space-y-6 ${themeClasses.card}`}>

            {/* Progress Header */}

            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">

              <span className="font-bold">

                Question {currentIndex + 1} of {EXAM_QUESTIONS.length}

              </span>

              <span className={`text-sm ${themeClasses.muted}`}>

                {currentQuestion.stimulusTitle} • {isCurrentLocked ? "Answer Locked" : "In Progress"}

              </span>

            </div>



            {/* Scenario Box */}

            <div className={`p-4 rounded-md border ${themeClasses.scenario}`}>

              <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">

                Community Scenario

              </p>

              <p>{currentQuestion.scenario}</p>

            </div>



            {/* Question Prompt */}

            <div>

              <h2 className="font-bold">{currentQuestion.question}</h2>

            </div>



            {/* Options */}

            <div className="space-y-3" role="radiogroup" aria-label="Answer choices">

              {currentQuestion.options.map((option) => {

                const isSelected = selectedAnswers[currentQuestion.id] === option.key;

                return (

                  <button

                    key={option.key}

                    type="button"

                    role="radio"

                    aria-checked={isSelected}

                    disabled={isCurrentLocked}

                    onClick={() =>

                      setSelectedAnswers((prev) => ({

                        ...prev,

                        [currentQuestion.id]: option.key,

                      }))

                    }

                    className={`w-full text-left p-4 rounded-md border transition-colors flex items-start gap-3 ${

                      isSelected ? themeClasses.optionSelected : themeClasses.optionDefault

                    } ${isCurrentLocked ? "opacity-80 cursor-not-allowed" : "cursor-pointer"}`}

                  >

                    <span className="font-bold shrink-0">{option.key}.</span>

                    <span>{option.text}</span>

                  </button>

                );

              })}

            </div>



            {/* Short Guided Explanation */}

            <div className="space-y-2 pt-2">

              <label htmlFor="brief-explanation" className="block font-semibold">

                Brief Explanation (1–2 sentences on why your choice fits the scenario):

              </label>

              <p className={`text-xs ${themeClasses.muted}`}>

                Tip: You may type your response or use your device's built-in voice-to-text microphone.

              </p>

              <textarea

                id="brief-explanation"

                rows={3}

                disabled={isCurrentLocked}

                value={explanations[currentQuestion.id] || ""}

                onChange={(e) =>

                  setExplanations((prev) => ({

                    ...prev,

                    [currentQuestion.id]: e.target.value,

                  }))

                }

                placeholder="Write a short sentence explaining your reasoning..."

                className={`w-full p-3 rounded-md border disabled:opacity-75 ${themeClasses.input}`}

              />

            </div>



            {warningMsg && (

              <p className="text-sm font-semibold text-red-700" role="alert">

                {warningMsg}

              </p>

            )}



            {/* Navigation Footer */}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t">

              <button

                type="button"

                disabled={currentIndex === 0}

                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}

                className="px-5 py-2.5 rounded-md border border-current font-semibold disabled:opacity-40 cursor-pointer"

              >

                Review Previous (View Only)

              </button>



              {currentIndex < EXAM_QUESTIONS.length - 1 ? (

                <button

                  type="button"

                  onClick={handleLockAndAdvance}

                  className="px-6 py-2.5 rounded-md bg-slate-900 text-white font-semibold cursor-pointer"

                >

                  Confirm & Next Question

                </button>

              ) : (

                <button

                  type="button"

                  onClick={() => {

                    setLockedItems((prev) => ({ ...prev, [currentQuestion.id]: true }));

                    handleFinalSubmit();

                  }}

                  className="px-6 py-2.5 rounded-md bg-emerald-800 text-white font-semibold cursor-pointer"

                >

                  Confirm & Submit Final Exam

                </button>

              )}

            </div>

          </section>

        )}

      </main>

    </div>

  );

}

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://thoughtful-community-voices.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8940b109-26aa-4244-b5bf-b27410b6d020).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
