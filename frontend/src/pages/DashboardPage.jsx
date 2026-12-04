//dashboardPage
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { progressData, roadmapStats, upNextTopic } = useApp();

  if (!progressData) {
    return (
      <main className="page-container">
        <p className="eyebrow">LOADING</p>
        <h1 className="page-title">Loading your progress...</h1>
      </main>
    );
  }

  const maxHours = Math.max(
    ...progressData.hoursThisWeek.map((entry) => entry.hours),
    3.1
  );

  return (
    <main className="page-container">
      <div className="dashboard-layout">
        <section aria-labelledby="dashboard-heading">
          <p className="eyebrow">{progressData.dayLabel}</p>
          <h1 id="dashboard-heading" className="page-title">
            {progressData.greeting}
          </h1>

          <div className="stats-grid">
            <Card className="stat-card">
              <p className="eyebrow">ROADMAP DONE</p>
              <p className="stat-value">{roadmapStats.percent}%</p>
            </Card>

            <Card className="stat-card">
              <p className="eyebrow">STUDY STREAK</p>
              <p className="stat-value">{progressData.studyStreakDays} days</p>
            </Card>

            <Card className="stat-card">
              <p className="eyebrow">MOCK INTERVIEWS</p>
              <p className="stat-value">{progressData.mockInterviewsCount}</p>
            </Card>
          </div>

          <Card className="hours-card">
            <p className="eyebrow">HOURS THIS WEEK</p>
            <div
              className="hours-chart"
              role="img"
              aria-label="Bar chart of study hours per day from Monday to Sunday"
            >
              {progressData.hoursThisWeek.map((entry) => {
                const heightPercent = entry.isRest
                  ? 8
                  : Math.max(16, Math.round((entry.hours / maxHours) * 100));
                return (
                  <div key={entry.day} className="hours-col">
                    <div className="hours-bar-wrap">
                      <div
                        className={`hours-bar${entry.isRest ? ' hours-bar--rest' : ''}`}
                        style={{ height: `${heightPercent}%` }}
                        title={`${entry.day}: ${entry.isRest ? '0 hrs' : `${entry.hours} hrs`}`}
                      />
                    </div>
                    <span className="hours-day">{entry.day}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </section>

        <aside className="side-stack" aria-label="Next steps and latest mock interview">
          <Card compact>
            <p className="eyebrow">UP NEXT</p>
            <h2 className="side-card-title">{upNextTopic.title}</h2>
            <p className="side-card-copy">{upNextTopic.description}</p>
            <div className="side-card-actions">
              <Button onClick={() => navigate('/roadmap')}>Continue</Button>
            </div>
          </Card>

          <Card compact>
            <p className="eyebrow">LATEST MOCK INTERVIEW</p>
            <div className="score-list">
              <div className="score-row">
                <span className="score-label">Technical accuracy</span>
                <span className="score-val">
                  {progressData.latestInterview.technicalAccuracy} / 10
                </span>
              </div>
              <div className="score-row">
                <span className="score-label">Clarity</span>
                <span className="score-val">
                  {progressData.latestInterview.clarity} / 10
                </span>
              </div>
              <div className="score-row">
                <span className="score-label">Depth of examples</span>
                <span
                  className={`score-val${
                    progressData.latestInterview.depthOfExamples <= 5
                      ? ' score-val--amber'
                      : ''
                  }`}
                >
                  {progressData.latestInterview.depthOfExamples} / 10
                </span>
              </div>
            </div>
            <p className="feedback-note">{progressData.latestInterview.note}</p>
          </Card>
        </aside>
      </div>
    </main>
  );
} 
//dashboard