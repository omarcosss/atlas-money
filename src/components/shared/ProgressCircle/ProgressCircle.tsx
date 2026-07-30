export function ProgressCircle({
  'aria-label': ariaLabel,
}: {
  'aria-label'?: string;
  isIndeterminate?: boolean;
}) {
  return (
    <span aria-label={ariaLabel} aria-hidden={!ariaLabel} className="react-aria-ProgressBar">
      <svg
        className="progress-spinner"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <circle cx="12" cy="12" r="10" strokeWidth="4" fill="none" className="track" />
        <circle
          cx="12"
          cy="12"
          r="10"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          pathLength="100"
          strokeDasharray="60 140"
          strokeDashoffset="0"
          className="fill"
        />
      </svg>
    </span>
  );
}
