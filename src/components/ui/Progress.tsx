import * as React from "react";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  className?: string;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = 0, max = 100, className = "", ...props }, ref) => {
    const pct = Math.min(100, Math.max(0, max ? (value / max) * 100 : 0));
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={`ris-progress h-2 w-full overflow-hidden rounded-full bg-gray-200 ${className}`.trim()}
        {...props}
      >
        <div
          className="ris-progress-bar h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    );
  }
);

Progress.displayName = "Progress";
