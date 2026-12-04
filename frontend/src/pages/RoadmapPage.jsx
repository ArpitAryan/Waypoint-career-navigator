import Card from '../components/Card';
import Tag from '../components/Tag';
import { useApp } from '../context/AppContext';

// Main component of the Roadmap page
export default function RoadmapPage() {

  // Get roadmap data, projects, statistics and toggle function
  const { roadmapData, projectsData, roadmapStats, toggleRoadmapTopic } = useApp();

   // Show loading message if roadmap data is not available
  if (!roadmapData) {
    return (
      <main className="page-container">
        <p className="eyebrow">LOADING</p>
        <h1 className="page-title">Building your roadmap...</h1>
      </main>
    );
  }

  return (
    <main className="page-container">
       {/* Roadmap heading and progress details */}
      <div className="roadmap-header">
        <div>
          <p className="eyebrow">{roadmapData.scheduleLabel}</p>
          <h1 className="page-title">Your roadmap</h1>
        </div>

         {/* Show completed topics and percentage */}
        <p className="roadmap-meta" aria-live="polite">
          {roadmapData.weekProgressLabel} &middot; {roadmapStats.completedCount} of{' '}
          {roadmapStats.totalCount} topics ({roadmapStats.percent}%)
        </p>
      </div>

      <section className="roadmap-grid" aria-label="Monthly roadmap">
        {roadmapData.months.map((month) => (
          <Card key={month.id} className="month-card">
            <p className="eyebrow">{month.label}</p>
            <h2 className="month-title">{month.title}</h2>

            <ul className="topic-list">
              {month.topics.map((topic) => (
                <li key={topic.id}>
                  <button
                    type="button"
                    className={`topic-button${topic.completed ? ' topic-button--done' : ''}`}
                    aria-pressed={topic.completed}
                    onClick={() => toggleRoadmapTopic(month.id, topic.id)}
                  >
                    <span className="topic-check" aria-hidden="true">
                      {topic.completed ? '✓' : ''}
                    </span>
                    <span className={topic.completed ? 'topic-label--done' : ''}>
                      {topic.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="month-project">
              <p className="month-project-label">Project</p>
              <p className="month-project-desc">{month.project}</p>
            </div>
          </Card>
        ))}
      </section>

      <section className="projects-section" aria-labelledby="projects-heading">
        <p className="eyebrow">HANDS-ON PRACTICE</p>
        <h2 id="projects-heading" className="section-heading">
          Recommended projects
        </h2>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <Card key={project.id} compact className="project-card">
              <div className="project-card-top">
                <span className="eyebrow">PROJECT</span>
                <span className="project-difficulty">{project.difficulty}</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <div className="tag-list">
                {project.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
