import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  analyzeProfile,
  getGaps,
  getInterviewQuestions,
  getInterviewReport,
  getProgress,
  getProjects,
  getRoadmap,
  submitInterviewAnswer,
  uploadResume,
} from '../api/client';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [resumeInfo, setResumeInfo] = useState({
    resumeId: 'res_sample',
    fileName: 'sample_resume.pdf',
    statusText: '2 pages, read',
  });
  const [targetRole, setTargetRole] = useState('Data Scientist');
  const [timeAvailable, setTimeAvailable] = useState('4 months, 10 hours a week');

  const [gapsData, setGapsData] = useState(null);
  const [roadmapData, setRoadmapData] = useState(null);
  const [projectsData, setProjectsData] = useState([]);
  const [progressData, setProgressData] = useState(null);
  const [hasTouchedRoadmap, setHasTouchedRoadmap] = useState(false);

  const [interviewQuestions, setInterviewQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [interviewMessages, setInterviewMessages] = useState([]);
  const [interviewAnswers, setInterviewAnswers] = useState([]);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [interviewReport, setInterviewReport] = useState(null);

  useEffect(() => {
    let active = true;
    async function loadInitialData() {
      const [gaps, roadmap, projects, progress, questions, report] = await Promise.all([
        getGaps('Data Scientist'),
        getRoadmap('Data Scientist', '16 weeks, 10 hours a week'),
        getProjects('Data Scientist'),
        getProgress(),
        getInterviewQuestions('Data Scientist'),
        getInterviewReport([]),
      ]);

      if (!active) return;
      setGapsData(gaps);
      setRoadmapData(roadmap);
      setProjectsData(projects);
      setProgressData(progress);
      setInterviewQuestions(questions);
      setInterviewReport(report);

      if (questions.length > 0) {
        setInterviewMessages([
          {
            id: `msg-q-${questions[0].id}`,
            sender: 'interviewer',
            text: questions[0].question,
            isQuestion: true,
          },
        ]);
      }
    }

    loadInitialData();
    return () => {
      active = false;
    };
  }, []);

  async function handleResumeUpload(file) {
    const uploaded = await uploadResume(file);
    setResumeInfo(uploaded);
    return uploaded;
  }

  async function runProfileAnalysis(nextRole, nextTime) {
    const role = nextRole.trim() || 'Data Scientist';
    const time = nextTime.trim() || '4 months, 10 hours a week';
    setTargetRole(role);
    setTimeAvailable(time);

    const [analysis, projects, questions] = await Promise.all([
      analyzeProfile({
        resumeId: resumeInfo.resumeId,
        targetRole: role,
        timeAvailable: time,
      }),
      getProjects(role),
      getInterviewQuestions(role),
    ]);

    setGapsData(analysis.gaps);
    setRoadmapData(analysis.roadmap);
    setProjectsData(projects);
    setInterviewQuestions(questions);
    setHasTouchedRoadmap(false);

    setCurrentQuestionIndex(0);
    setInterviewAnswers([]);
    setInterviewComplete(false);
    if (questions.length > 0) {
      setInterviewMessages([
        {
          id: `msg-q-${questions[0].id}`,
          sender: 'interviewer',
          text: questions[0].question,
          isQuestion: true,
        },
      ]);
    }
  }

  function toggleRoadmapTopic(monthId, topicId) {
    setHasTouchedRoadmap(true);
    setRoadmapData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        months: prev.months.map((month) => {
          if (month.id !== monthId) return month;
          return {
            ...month,
            topics: month.topics.map((topic) =>
              topic.id === topicId ? { ...topic, completed: !topic.completed } : topic
            ),
          };
        }),
      };
    });
  }

  const roadmapStats = useMemo(() => {
    if (!roadmapData) {
      return { completedCount: 2, totalCount: 12, percent: 19 };
    }
    const allTopics = roadmapData.months.flatMap((month) => month.topics);
    const totalCount = allTopics.length || 1;
    const completedCount = allTopics.filter((topic) => topic.completed).length;
    const computedPercent = Math.round((completedCount / totalCount) * 100);
    const percent =
      !hasTouchedRoadmap && progressData ? progressData.roadmapDonePercent : computedPercent;

    return { completedCount, totalCount, percent };
  }, [roadmapData, hasTouchedRoadmap, progressData]);

  const upNextTopic = useMemo(() => {
    if (!hasTouchedRoadmap && progressData?.upNext) {
      return progressData.upNext;
    }
    if (!roadmapData) {
      return {
        title: 'Hypothesis testing, part 2',
        description: '90 minutes, then 10 practice questions.',
      };
    }
    for (const month of roadmapData.months) {
      const next = month.topics.find((topic) => !topic.completed);
      if (next) {
        return {
          title: next.title,
          description: `${month.title} — 60 to 90 minutes of focused practice.`,
        };
      }
    }
    return {
      title: 'All roadmap topics complete',
      description: 'Review your capstone project or run another mock interview.',
    };
  }, [roadmapData, hasTouchedRoadmap, progressData]);

  async function sendInterviewAnswer(answerText) {
    const currentQuestion = interviewQuestions[currentQuestionIndex];
    if (!currentQuestion || !answerText.trim()) return;

    const studentMsg = {
      id: `msg-a-${currentQuestion.id}-${Date.now()}`,
      sender: 'student',
      text: answerText.trim(),
    };

    setInterviewMessages((prev) => [...prev, studentMsg]);

    const nextAnswers = [
      ...interviewAnswers,
      { questionId: currentQuestion.id, answer: answerText.trim() },
    ];
    setInterviewAnswers(nextAnswers);

    const response = await submitInterviewAnswer({
      questionId: currentQuestion.id,
      answer: answerText.trim(),
      questionNumber: currentQuestion.number,
    });

    const followUpMsg = {
      id: `msg-f-${currentQuestion.id}-${Date.now()}`,
      sender: 'interviewer',
      text: response.followUp,
      isQuestion: false,
    };

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < interviewQuestions.length) {
      const nextQ = interviewQuestions[nextIndex];
      const nextQMsg = {
        id: `msg-q-${nextQ.id}-${Date.now()}`,
        sender: 'interviewer',
        text: nextQ.question,
        isQuestion: true,
      };
      setInterviewMessages((prev) => [...prev, followUpMsg, nextQMsg]);
      setCurrentQuestionIndex(nextIndex);
    } else {
      setInterviewMessages((prev) => [...prev, followUpMsg]);
      setInterviewComplete(true);
    }
  }

  async function finishInterview() {
    const report = await getInterviewReport(interviewAnswers);
    setInterviewReport({
      ...report,
      role: targetRole,
    });

    if (interviewAnswers.length > 0) {
      setProgressData((prev) =>
        prev
          ? {
              ...prev,
              mockInterviewsCount: prev.mockInterviewsCount + 1,
              latestInterview: {
                technicalAccuracy: report.scores.technicalAccuracy,
                clarity: report.scores.clarity,
                depthOfExamples: report.scores.depthOfExamples,
                note: 'Next time, back each answer with a number from your own project.',
              },
            }
          : prev
      );
    }

    return report;
  }

  async function resetInterview() {
    const questions =
      interviewQuestions.length > 0
        ? interviewQuestions
        : await getInterviewQuestions(targetRole);
    setInterviewQuestions(questions);
    setCurrentQuestionIndex(0);
    setInterviewAnswers([]);
    setInterviewComplete(false);
    if (questions.length > 0) {
      setInterviewMessages([
        {
          id: `msg-q-${questions[0].id}-${Date.now()}`,
          sender: 'interviewer',
          text: questions[0].question,
          isQuestion: true,
        },
      ]);
    } else {
      setInterviewMessages([]);
    }
  }

  const value = {
    resumeInfo,
    targetRole,
    timeAvailable,
    gapsData,
    roadmapData,
    projectsData,
    progressData,
    roadmapStats,
    upNextTopic,
    interviewQuestions,
    currentQuestionIndex,
    interviewMessages,
    interviewAnswers,
    interviewComplete,
    interviewReport,
    handleResumeUpload,
    runProfileAnalysis,
    toggleRoadmapTopic,
    sendInterviewAnswer,
    finishInterview,
    resetInterview,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
