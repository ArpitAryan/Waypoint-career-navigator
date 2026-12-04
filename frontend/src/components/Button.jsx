export default function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = [
    'btn',
    variant === 'secondary' ? 'btn--secondary' : 'btn--primary',
    fullWidth ? 'btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
