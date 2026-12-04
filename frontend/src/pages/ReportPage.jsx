import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';

export default function ReportPage() {
  const navigate = useNavigate(); // Used to navigate between pages
  const { targetRole, interviewReport, resetInterview } = useApp(); // Getting interview data from context

  if (!interviewReport) {
    return (
      <main className="page-container">
        <p className="eyebrow">LOADING</p>git add frontend/src/pages/ReportPage.jsx
        <h1 className="page-title">Preparing your report...</h1>
      </main>
    );
  }

  const { scores, feedback } = interviewReport; // Extracting scores and feedback from the report

  async function handlePractiseAgain() {
    await resetInterview();
    navigate('/interview');
  }

  return (
    <main className="page-container">
      <p className="eyebrow">INTERVIEW REPORT &middot; {targetRole.toUpperCase()}</p>
      <h1 className="page-title">How your mock interview went.</h1>

      <div className="report-layout">
        <Card>
          <p className="eyebrow">SCORES</p>
          <div className="report-scores-grid">
            <div className="report-score-row">
              <span className="score-label">Technical accuracy</span>
              <span
                className={`report-score-number${
                  scores.technicalAccuracy <= 5 ? ' report-score-number--amber' : ''
                }`}
              >
                {scores.technicalAccuracy} / 10
              </span>
            </div>

            <div className="report-score-row">
              <span className="score-label">Clarity</span>
              <span
                className={`report-score-number${
                  scores.clarity <= 5 ? ' report-score-number--amber' : ''
                }`}
              >
                {scores.clarity} / 10
              </span>
            </div>

            <div className="report-score-row">
              <span className="score-label">Depth of examples</span>
              <span
                className={`report-score-number${
                  scores.depthOfExamples <= 5 ? ' report-score-number--amber' : ''
                }`}
              >
                {scores.depthOfExamples} / 10
              </span>
            </div>
          </div>
        </Card>

        <Card>
          <p className="eyebrow">WRITTEN FEEDBACK</p>
          <h2 className="report-feedback-title">What to keep and what to sharpen</h2>
          <p className="report-feedback-body">{feedback}</p>

          <div className="report-actions">
            <Button onClick={handlePractiseAgain}>Practise again</Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard')}>
              Back to progress
            </Button>
          </div>
        </Card>
      </div>
    </main>
  );
}
