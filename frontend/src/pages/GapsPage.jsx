import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import SkillBar from '../components/SkillBar';
import Tag from '../components/Tag';
import { useApp } from '../context/AppContext';

export default function GapsPage() {
  const navigate = useNavigate();
  const { gapsData } = useApp();

  // Display a loading message while skill profile data is being fetched.
  if (!gapsData) {
    return (
      <main className="page-container">
        <p className="eyebrow">LOADING</p>
        <h1 className="page-title">Reading your skill profile...</h1>
      </main>
    );
  }

  return (
    <main className="page-container">
      <div className="two-col-layout">
        <section aria-labelledby="gaps-heading">
          <p className="eyebrow">{gapsData.roleLabel}</p>
          <h1 id="gaps-heading" className="page-title">
            You are about {gapsData.overallMatch}% of the way there.
          </h1>

          {/* Display skill levels and highlight missing skills. */}
          <div className="gaps-list">
            {gapsData.skills.map((skill) => (
              <SkillBar
                key={skill.id}
                name={skill.name}
                level={skill.level}
                required={skill.required}
                status={skill.status}
                isGap={skill.isGap}
              />
            ))}
          </div>

          <p className="gaps-footnote">
            The black mark is what most postings for this role ask for.
          </p>
        </section>

        <aside className="side-stack" aria-label="Resume highlights and next steps">
          <Card compact>
            <p className="eyebrow">FOUND IN YOUR RESUME</p>
            <div className="tag-list">
              {gapsData.resumeSkills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </div>
          </Card>

          <Card compact>
            <p className="eyebrow">START WITH THESE</p>
            <h2 className="side-card-title">{gapsData.priority.title}</h2>
            <p className="side-card-copy">{gapsData.priority.description}</p>
            <div className="side-card-actions">
              {/* Navigate to the roadmap page when the button is clicked. */}
              <Button onClick={() => navigate('/roadmap')}>See the roadmap</Button>
            </div>
          </Card>
        </aside>
      </div>
    </main>
  );
}