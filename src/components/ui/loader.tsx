'use client';

import { cn } from '@/lib/utils';

export function Loader({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center', className)}>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <g fill="none" fillRule="evenodd">
          <circle
            stroke="currentColor"
            strokeWidth="2"
            cx="24"
            cy="24"
            r="23"
          />
          <g fill="currentColor">
            <circle
              cx="16"
              cy="24"
              r="3"
              className="animate-wave"
            />
            <circle
              cx="24"
              cy="24"
              r="3"
              className="animate-wave [animation-delay:-0.1s]"
            />
            <circle
              cx="32"
              cy="24"
              r="3"
              className="animate-wave [animation-delay:-0.2s]"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
