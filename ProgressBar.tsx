interface ProgressBarProps {
  progress: number;
  status: string;
}

export function ProgressBar({ progress, status }: ProgressBarProps) {
  const statusColors: Record<string, string> = {
    idle: 'bg-gray-600',
    queued: 'bg-yellow-500',
    running: 'bg-indigo-500',
    completed: 'bg-emerald-500',
    failed: 'bg-red-500',
  };

  const statusLabels: Record<string, string> = {
    idle: 'Ready',
    queued: 'Queued',
    running: 'Researching',
    completed: 'Complete',
    failed: 'Failed',
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-400 font-medium flex items-center gap-1.5">
          {status === 'running' && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
            </span>
          )}
          {statusLabels[status] || status}
        </span>
        <span className="text-gray-500 tabular-nums font-mono">{progress}%</span>
      </div>
      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${statusColors[status] || 'bg-gray-600'} ${status === 'running' ? 'animate-pulse' : ''}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
