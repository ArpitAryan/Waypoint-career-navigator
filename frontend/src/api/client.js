// Change this single constant to your FastAPI server URL (e.g. 'http://localhost:8000')
// when switching from mock data to the real backend.
export const API_BASE_URL = '';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${endpoint}`);
  }

  return response.json();
}

const MOCK_GAPS = {
  roleLabel: 'DATA SCIENTIST, ENTRY LEVEL',
  overallMatch: 55,
  skills: [
    { id: 'python', name: 'Python', level: 80, required: 88, status: 'Strong', isGap: false },
    { id: 'viz', name: 'Data visualisation', level: 60, required: 70, status: 'Close', isGap: false },
    { id: 'sql', name: 'SQL', level: 50, required: 85, status: 'Gap', isGap: true },
    { id: 'stats', name: 'Statistics', level: 38, required: 80, status: 'Gap', isGap: true },
    { id: 'ml', name: 'Machine learning', level: 30, required: 85, status: 'Gap', isGap: true },
    { id: 'deploy', name: 'Deploying models', level: 8, required: 60, status: 'Gap', isGap: true },
  ],
  resumeSkills: ['Python', 'Pandas', 'Matplotlib', 'Excel', 'Git', 'Basic SQL'],
  priority: {
    title: 'Statistics, then SQL',
    description: 'Every later topic leans on them, and interviewers ask about both first.',
  },
};

const MOCK_ROADMAP = {
  scheduleLabel: '16 WEEKS, 10 HOURS A WEEK',
  weekProgressLabel: 'Week 3 of 16',
  months: [
    {
      id: 'month-1',
      label: 'MONTH 1',
      title: 'Statistics and SQL',
      topics: [
        { id: 'm1-t1', title: 'Probability, distributions', completed: true },
        { id: 'm1-t2', title: 'Hypothesis testing', completed: true },
        { id: 'm1-t3', title: 'Joins and window functions', completed: false },
      ],
      project: 'Analyse a public city dataset in SQL',
    },
    {
      id: 'month-2',
      label: 'MONTH 2',
      title: 'Machine learning basics',
      topics: [
        { id: 'm2-t1', title: 'Regression, trees', completed: false },
        { id: 'm2-t2', title: 'Cross-validation', completed: false },
        { id: 'm2-t3', title: 'Feature work in scikit-learn', completed: false },
      ],
      project: 'Predict house prices, explain the errors',
    },
    {
      id: 'month-3',
      label: 'MONTH 3',
      title: 'Applied modelling',
      topics: [
        { id: 'm3-t1', title: 'Classification metrics', completed: false },
        { id: 'm3-t2', title: 'Text data basics', completed: false },
        { id: 'm3-t3', title: 'Model tuning', completed: false },
      ],
      project: 'Customer churn model with a short write-up',
    },
    {
      id: 'month-4',
      label: 'MONTH 4',
      title: 'Ship and interview',
      topics: [
        { id: 'm4-t1', title: 'Serve a model with FastAPI', completed: false },
        { id: 'm4-t2', title: 'Portfolio polish', completed: false },
        { id: 'm4-t3', title: 'Weekly mock interviews', completed: false },
      ],
      project: 'Deployed prediction app, live link',
    },
  ],
};

const MOCK_PROJECTS = [
  {
    id: 'proj-1',
    title: 'City 311 Service Requests Audit',
    summary: 'Write window queries to measure response-time medians across neighbourhoods and spot reporting outliers.',
    skills: ['SQL', 'Statistics', 'Data cleaning'],
    difficulty: 'Beginner',
  },
  {
    id: 'proj-2',
    title: 'House Price Error Breakdown',
    summary: 'Compare linear regression and gradient boosted trees, then inspect the top 20 residuals to explain model blind spots.',
    skills: ['Python', 'Regression', 'Cross-validation'],
    difficulty: 'Intermediate',
  },
  {
    id: 'proj-3',
    title: 'Churn Scoring Endpoint',
    summary: 'Train a calibrated classifier on subscription logs and expose a single prediction route with input checks.',
    skills: ['Scikit-learn', 'Classification', 'FastAPI'],
    difficulty: 'Applied',
  },
];

const MOCK_INTERVIEW_QUESTIONS = [
  {
    id: 'q1',
    number: 1,
    question:
      'Walk me through a data analysis project you built in Python or Pandas. What question were you trying to answer, and what did you change after seeing the first results?',
    followUp:
      'Good start. Hiring managers listen closely for one concrete number—how much missing data you dropped, or what metric shifted—so keep a specific figure handy.',
  },
  {
    id: 'q2',
    number: 2,
    question:
      'In SQL, when would you choose a window function like ROW_NUMBER() or AVG() OVER (...) instead of a regular GROUP BY?',
    followUp:
      'Clear distinction. Mentioning row-level context alongside an aggregate is usually what interviewers want to hear.',
  },
  {
    id: 'q3',
    number: 3,
    question:
      'Suppose a product team sees a 3% lift in checkout conversion during a two-day A/B test. What checks would you run before calling it a win?',
    followUp:
      'Covering sample size, novelty effects, and peeking helps show statistical discipline rather than just quoting a p-value.',
  },
  {
    id: 'q4',
    number: 4,
    question:
      'If you are predicting customer churn and only 4% of accounts cancel each month, why is accuracy misleading and what would you track instead?',
    followUp:
      'Solid reasoning. Connecting precision, recall, or PR-AUC back to the cost of outreach makes your answer stand out.',
  },
  {
    id: 'q5',
    number: 5,
    question:
      'Once a scikit-learn model performs well in a notebook, what steps are needed to make it reliable when served through an API?',
    followUp:
      'That wraps up the five questions. Whenever you are ready, select Finish to review your scores and feedback.',
  },
];

const MOCK_INTERVIEW_REPORT = {
  role: 'Data Scientist',
  scores: {
    technicalAccuracy: 7,
    clarity: 8,
    depthOfExamples: 5,
  },
  feedback:
    'Your explanations of SQL grouping, class imbalance, and basic test hygiene are clear and easy to follow. Where answers lose marks is specificity: when describing past Python or Pandas work, name the dataset size, the baseline metric, and one trade-off you measured. Next time, back each answer with a number from your own project.',
  strengths: [
    'Plain, structured answers without unnecessary jargon',
    'Strong grasp of why accuracy fails on imbalanced targets',
  ],
  nextFocus: [
    'Quantify results in every project example (rows, error rate, lift)',
    'Practise explaining p-values and test duration under time pressure',
  ],
};

const MOCK_PROGRESS = {
  dayLabel: 'MONDAY',
  greeting: 'Good to see you back.',
  roadmapDonePercent: 19,
  studyStreakDays: 6,
  mockInterviewsCount: 2,
  hoursThisWeek: [
    { day: 'Mon', hours: 2.0, isRest: false },
    { day: 'Tue', hours: 3.1, isRest: false },
    { day: 'Wed', hours: 1.3, isRest: false },
    { day: 'Thu', hours: 2.5, isRest: false },
    { day: 'Fri', hours: 1.8, isRest: false },
    { day: 'Sat', hours: 0.2, isRest: true },
    { day: 'Sun', hours: 0.2, isRest: true },
  ],
  upNext: {
    title: 'Hypothesis testing, part 2',
    description: '90 minutes, then 10 practice questions.',
  },
  latestInterview: {
    technicalAccuracy: 7,
    clarity: 8,
    depthOfExamples: 5,
    note: 'Next time, back each answer with a number from your own project.',
  },
};

// POST /api/resume/upload
export async function uploadResume(file) {
  if (API_BASE_URL) {
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`${API_BASE_URL}/api/resume/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!response.ok) {
      throw new Error(`Upload failed (${response.status})`);
    }
    return response.json();
  }

  await delay(300);
  return {
    resumeId: `res_${Date.now()}`,
    fileName: file ? file.name : 'sample_resume.pdf',
    statusText: '2 pages, read',
  };
}

// POST /api/analyze (resume + target role)
export async function analyzeProfile({ resumeId, targetRole, timeAvailable }) {
  if (API_BASE_URL) {
    return request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ resumeId, targetRole, timeAvailable }),
    });
  }

  await delay(850);
  const trimmedRole = (targetRole || 'Data Scientist').trim();
  const trimmedTime = (timeAvailable || '4 months, 10 hours a week').trim();

  return {
    targetRole: trimmedRole,
    timeAvailable: trimmedTime,
    gaps: {
      ...MOCK_GAPS,
      roleLabel: `${trimmedRole.toUpperCase()}, ENTRY LEVEL`,
    },
    roadmap: {
      ...MOCK_ROADMAP,
      scheduleLabel: trimmedTime.toUpperCase(),
    },
  };
}

// GET /api/gaps
export async function getGaps(targetRole = 'Data Scientist') {
  if (API_BASE_URL) {
    return request(`/api/gaps?role=${encodeURIComponent(targetRole)}`);
  }

  await delay(150);
  return {
    ...MOCK_GAPS,
    roleLabel: `${targetRole.toUpperCase()}, ENTRY LEVEL`,
  };
}

// GET /api/roadmap
export async function getRoadmap(targetRole = 'Data Scientist', timeAvailable = '16 weeks, 10 hours a week') {
  if (API_BASE_URL) {
    return request(
      `/api/roadmap?role=${encodeURIComponent(targetRole)}&time=${encodeURIComponent(timeAvailable)}`
    );
  }

  await delay(150);
  return {
    ...MOCK_ROADMAP,
    scheduleLabel: timeAvailable.toUpperCase(),
  };
}

// GET /api/projects
export async function getProjects(targetRole = 'Data Scientist') {
  if (API_BASE_URL) {
    return request(`/api/projects?role=${encodeURIComponent(targetRole)}`);
  }

  await delay(150);
  return MOCK_PROJECTS;
}

// GET /api/interview/questions
export async function getInterviewQuestions(targetRole = 'Data Scientist') {
  if (API_BASE_URL) {
    return request(`/api/interview/questions?role=${encodeURIComponent(targetRole)}`);
  }

  await delay(180);
  return MOCK_INTERVIEW_QUESTIONS;
}

// POST /api/interview/answer
export async function submitInterviewAnswer({ questionId, answer, questionNumber }) {
  if (API_BASE_URL) {
    return request('/api/interview/answer', {
      method: 'POST',
      body: JSON.stringify({ questionId, answer, questionNumber }),
    });
  }

  await delay(450);
  const matched = MOCK_INTERVIEW_QUESTIONS.find((item) => item.id === questionId);
  const wordCount = (answer || '').trim().split(/\s+/).filter(Boolean).length;
  const followUp =
    wordCount < 10
      ? 'A little brief—try adding one concrete example or metric if this comes up in a live interview.'
      : matched?.followUp || 'Thanks. Let us move on to the next question.';

  return {
    accepted: true,
    followUp,
  };
}

// GET /api/interview/report
export async function getInterviewReport(answers = []) {
  if (API_BASE_URL) {
    return request('/api/interview/report');
  }

  await delay(300);
  if (answers.length === 0) {
    return MOCK_INTERVIEW_REPORT;
  }

  const avgWords =
    answers.reduce((sum, item) => sum + item.answer.trim().split(/\s+/).filter(Boolean).length, 0) /
    answers.length;
  const depthScore = avgWords >= 35 ? 7 : avgWords >= 20 ? 6 : 5;
  const clarityScore = answers.length >= 4 ? 8 : 7;
  const techScore = answers.length >= 3 ? 7 : 6;

  return {
    ...MOCK_INTERVIEW_REPORT,
    scores: {
      technicalAccuracy: techScore,
      clarity: clarityScore,
      depthOfExamples: depthScore,
    },
  };
}

// GET /api/progress
export async function getProgress() {
  if (API_BASE_URL) {
    return request('/api/progress');
  }

  await delay(150);
  return MOCK_PROGRESS;
}

// POST /api/auth/login
export async function login(email, password) {
  if (API_BASE_URL) {
    return request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  await delay(800);
  return {
    authenticated: true,
    user: {
      email: email.trim(),
    },
  };
}

// POST /api/auth/signup
export async function signup(name, email, password) {
  if (API_BASE_URL) {
    return request('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  }

  await delay(800);
  return {
    authenticated: true,
    user: {
      name: name.trim(),
      email: email.trim(),
    },
  };
}
