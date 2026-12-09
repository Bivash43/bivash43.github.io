import { CheckCircle2, Circle, Clock, FlaskConical } from 'lucide-react';

export default function XaiDriftVisualizer({ roadmap }) {
  const completedCount = roadmap.filter((item) => item.status === 'done').length;
  const progressPct = Math.round((completedCount / roadmap.length) * 100);

  return (
    <div className="mt-5 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
          <FlaskConical className="h-3.5 w-3.5 text-cyan-500" />
          <span>RESEARCH PROGRESS</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-500" />
          {completedCount}/{roadmap.length} milestones · Initial Phase
        </span>
      </div>

      <div className="mb-3">
        <div className="mb-1 flex justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          <span>Dissertation Development</span>
          <span className="font-semibold text-cyan-600 dark:text-cyan-400">{progressPct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <ul className="space-y-2">
        {roadmap.slice(0, 5).map((item) => (
          <li
            key={item.label}
            className="flex items-start gap-2 rounded-xl border border-zinc-200/70 bg-white/90 px-2.5 py-1.5 text-xs dark:border-zinc-800/80 dark:bg-zinc-900/80"
          >
            {item.status === 'done' ? (
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
            ) : item.status === 'in_progress' ? (
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
            ) : (
              <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-300 dark:text-zinc-700" />
            )}
            <span
              className={
                item.status === 'done'
                  ? 'text-zinc-900 dark:text-zinc-100'
                  : item.status === 'in_progress'
                  ? 'font-medium text-cyan-700 dark:text-cyan-300'
                  : 'text-zinc-500 dark:text-zinc-400'
              }
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-2.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
        Research actively ongoing · Early-stage dissertation build
      </div>
    </div>
  );
}
