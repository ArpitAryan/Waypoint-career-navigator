export default function SkillBar({ name, level, required, status, isGap }) {
  const clampedLevel = Math.max(0, Math.min(100, level));
  const clampedRequired = Math.max(0, Math.min(100, required));

  return (
    <div className="skill-bar">
      <div className="skill-bar-header">
        <span className="skill-bar-name">{name}</span>
        <span className={`skill-bar-status${isGap ? ' skill-bar-status--gap' : ''}`}>
          {status}
        </span>
      </div>

      <div
        className="skill-bar-track"
        role="progressbar"
        aria-label={`${name} proficiency`}
        aria-valuenow={clampedLevel}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`skill-bar-fill${isGap ? ' skill-bar-fill--gap' : ''}`}
          style={{ width: `${clampedLevel}%` }}
        />
        <span
          className="skill-bar-marker"
          style={{ left: `${clampedRequired}%` }}
          title={`Role requirement: ${clampedRequired}%`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
