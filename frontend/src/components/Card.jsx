export default function Card({ children, className = '', compact = false, as: Component = 'div' }) {
  const classes = ['card', compact ? 'card--compact' : '', className].filter(Boolean).join(' ');
  return <Component className={classes}>{children}</Component>;
}
