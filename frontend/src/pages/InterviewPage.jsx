import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';

export default function InterviewPage() {
  const navigate = useNavigate();
  const {
    targetRole,
    interviewQuestions,
    currentQuestionIndex,
    interviewMessages,
    interviewComplete,
    sendInterviewAnswer,
    finishInterview,
  } = useApp();

  const [draft, setDraft] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);

  const totalQuestions = interviewQuestions.length || 5;
  const displayedQuestionNumber = Math.min(currentQuestionIndex + 1, totalQuestions);

  async function handleSubmitAnswer(event) {
    event.preventDefault();
    if (!draft.trim() || isSending || interviewComplete) return;

    const answerToSend = draft;
    setDraft('');
    setIsSending(true);
    try {
      await sendInterviewAnswer(answerToSend);
    } finally {
      setIsSending(false);
    }
  }

  async function handleFinish() {
    if (isFinishing) return;
    setIsFinishing(true);
    try {
      await finishInterview();
      navigate('/report');
    } finally {
      setIsFinishing(false);
    }
  }

  return (
    <main className="page-container">
      <div className="interview-header">
        <div>
          <p className="eyebrow">MOCK INTERVIEW &middot; {targetRole.toUpperCase()}</p>
          <h1 className="page-title">Practise out loud.</h1>
        </div>

        <div className="interview-header-right">
          <span className="interview-counter" aria-live="polite">
            Question {displayedQuestionNumber} of {totalQuestions}
          </span>
          <Button
            variant={interviewComplete ? 'primary' : 'secondary'}
            onClick={handleFinish}
            disabled={isFinishing}
          >
            {isFinishing ? 'Scoring...' : 'Finish'}
          </Button>
        </div>
      </div>

      <Card className="interview-card">
        <div className="chat-thread" aria-live="polite">
          {interviewMessages.map((msg) => (
            <div
              key={msg.id}
              className={`chat-message${
                msg.sender === 'student' ? ' chat-message--student' : ''
              }`}
            >
              <span className="eyebrow">
                {msg.sender === 'student' ? 'YOU' : 'INTERVIEWER'}
              </span>
              <p className={msg.isQuestion ? 'chat-question-text' : 'chat-text'}>
                {msg.text}
              </p>
            </div>
          ))}
        </div>

        {!interviewComplete ? (
          <form className="chat-composer" onSubmit={handleSubmitAnswer}>
            <label htmlFor="interview-answer" className="eyebrow">
              YOUR ANSWER
            </label>
            <textarea
              id="interview-answer"
              className="form-textarea"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Write how you would explain this in a real interview..."
              disabled={isSending}
            />
            <div className="chat-composer-actions">
              <span className="chat-hint">
                Aim for two or three clear sentences with a concrete example.
              </span>
              <Button type="submit" disabled={!draft.trim() || isSending}>
                {isSending ? 'Reviewing...' : 'Send answer'}
              </Button>
            </div>
          </form>
        ) : (
          <div className="chat-composer">
            <p className="chat-text">
              You have answered all five questions. Open your report to see scores and written feedback.
            </p>
            <div className="chat-composer-actions">
              <Button onClick={handleFinish} disabled={isFinishing}>
                {isFinishing ? 'Scoring...' : 'View interview report'}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </main>
  );
}
