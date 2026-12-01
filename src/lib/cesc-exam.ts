export interface QuestionOption {
  key: string;
  text: string;
}

export interface QuestionItem {
  id: number;
  originalNumber: number;
  stimulusTitle: string;
  scenario: string;
  question: string;
  options: QuestionOption[];
  correctAnswer: string;
}

export interface SavedSubmission {
  studentName: string;
  submittedAt: string;
  score: number;
  selectedAnswers: Record<number, string>;
  explanations: Record<number, string>;
}

export const STORAGE_KEY = "cesc_lesson3_exam_completed_v1";

export const EXAM_QUESTIONS: QuestionItem[] = [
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
      {
        key: "C",
        text: "Conducting a heritage and livelihood fair organized jointly by native residents and new workers.",
      },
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
      {
        key: "B",
        text: "Formal HOA structures are always superior because private contractors do not require community cooperation.",
      },
      {
        key: "C",
        text: "Informal networks enable rapid, highly empathetic mutual assistance (bayanihan), whereas formal HOAs provide structured resource mobilization and clear lines of administrative accountability.",
      },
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
      {
        key: "B",
        text: "It ensures interventions address unique cultural, socio-economic, and structural needs without marginalizing subgroups.",
      },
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
      {
        key: "D",
        text: "The individual recognizes that personal health and quality of life are directly tied to the collective health and environmental integrity of the community.",
      },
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
      {
        key: "D",
        text: "An integrated program combining community-wide waste sorting, youth-led policy lobbying at the barangay council, and establishing a circular eco-brick livelihood model.",
      },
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
      {
        key: "B",
        text: "By sharing data, best practices, and advocacy models through youth networks to inspire similar grassroots actions nationwide and globally.",
      },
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

export function getUnansweredItemIds(selectedAnswers: Record<number, string>): number[] {
  return EXAM_QUESTIONS.filter((question) => !selectedAnswers[question.id]).map((question) => question.id);
}

export function calculateExamScore(selectedAnswers: Record<number, string>): number {
  return EXAM_QUESTIONS.reduce(
    (total, question) => total + Number(selectedAnswers[question.id] === question.correctAnswer),
    0,
  );
}

export function buildSummaryText(record: SavedSubmission): string {
  const lines = [
    "COMMUNITY ENGAGEMENT, SOLIDARITY, AND CITIZENSHIP (CESC) - LESSON 3 EXAM RECORD",
    `Examinee: ${record.studentName}`,
    `Submitted At: ${record.submittedAt}`,
    `Multiple-Choice Score: ${record.score} / ${EXAM_QUESTIONS.length}`,
    "------------------------------------------------------------",
  ];

  EXAM_QUESTIONS.forEach((question, index) => {
    const chosen = record.selectedAnswers[question.id] || "No answer selected";
    const reason = record.explanations[question.id]?.trim() || "No written explanation provided";
    lines.push(
      `Item ${index + 1} (Mock Test #${question.originalNumber}): Selected ${chosen} (Key: ${question.correctAnswer})`,
      `Brief Explanation: ${reason}`,
      "",
    );
  });

  return lines.join("\n");
}