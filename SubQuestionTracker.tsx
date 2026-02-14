import type { SubQuestion } from '@/types';

interface SubQuestionTrackerProps {
  subQuestions: SubQuestion[];
  currentIndex: number;
}

const STATUS_CONFIG: Record<string, { icon: string; color: string; label: string }> = {
  pending: { icon: '○', color: 'text-gray-500', label: 'Pending' },
  researching: { icon: '◎', color: 'text-blue-400', label: 'Researching' },
  analyzed: { icon: '◉', color: 'text-amber-400', label: 'Analyzing' },
  critiqued: { icon: '◈', color: 'text-rose-400', label: 'Under Review' },
  retry: { icon: '↻', color: 'text-orange-400', label: 'Retrying' },
  complete: { icon: '●', color: 'text-emerald-400', label: 'Complete' },
};

export function SubQuestionTracker({ subQuestions, currentIndex }: SubQuestionTrackerProps) {
  if (subQuestions.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Sub-Questions</h3>
      <div className="space-y-1.5">
        {subQuestions.map((sq, i) => {
          const config = STATUS_CONFIG[sq.status] || STATUS_CONFIG.pending;
          const isCurrent = i === currentIndex;
          
          return (
            <div
              key={sq.id}
              className={`flex items-start gap-2 px-3 py-2 rounded-lg text-xs transition-all ${
                isCurrent
                  ? 'bg-indigo-500/10 border border-indigo-500/30'
                  : sq.status === 'complete'
                    ? 'bg-emerald-500/5 border border-emerald-500/10'
                    : 'bg-gray-800/30 border border-transparent'
              }`}
            >
              <span className={`${config.color} text-sm mt-0.5 shrink-0`}>{config.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-medium truncate ${isCurrent ? 'text-indigo-300' : 'text-gray-300'}`}>
                    Q{i + 1}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    {sq.confidenceScore > 0 && (
                      <span className={`tabular-nums font-mono ${
                        sq.confidenceScore >= 70 ? 'text-emerald-400' : 'text-orange-400'
                      }`}>
                        {sq.confidenceScore}%
                      </span>
                    )}
                    <span className={`${config.color} text-[10px]`}>{config.label}</span>
                  </div>
                </div>
                <p className="text-gray-500 truncate mt-0.5" title={sq.question}>
                  {sq.question}
                </p>
                {sq.attempts > 1 && (
                  <span className="text-[10px] text-orange-400/60 mt-0.5 block">
                    Attempt {sq.attempts}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
