import { useState } from 'react';
import { CheckCircle2, Circle, GitBranch, ShieldCheck } from 'lucide-react';

export default function PersonalAssistantPreview({ phases }) {
  const [activePhaseId, setActivePhaseId] = useState(phases[0].id);
  const currentPhase = phases.find((p) => p.id === activePhaseId) || phases[0];

  const allItems = phases.flatMap((p) => p.items);
  const totalBuilt = allItems.filter((i) => i.status === 'built').length;
  const totalPlanned = allItems.length - totalBuilt;
  const overallPct = Math.round((totalBuilt / allItems.length) * 100);

  return (
    <div className="mt-5 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
          <GitBranch className="h-3.5 w-3.5 text-amber-500" />
          <span>README PROGRESS TRACKER</span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
            {totalBuilt} Built
          </span>
          <span className="rounded-full bg-zinc-200/80 px-2 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            {totalPlanned} Planned
          </span>
        </div>

        <div className="inline-flex flex-wrap gap-1 rounded-full border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
          {phases.map((phase) => {
            const phaseBuilt = phase.items.filter((i) => i.status === 'built').length;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActivePhaseId(phase.id)}
                className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${
                  activePhaseId === phase.id
                    ? 'bg-amber-500 font-semibold text-zinc-950'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {phase.label} ({phaseBuilt}/{phase.items.length})
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
          <span className="text-zinc-500 dark:text-zinc-400">
            Overall Roadmap Completion ({totalBuilt}/{allItems.length} features)
          </span>
          <span className="font-semibold text-amber-600 dark:text-amber-400">{overallPct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${overallPct}%` }}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {currentPhase.items.map((item) => {
          const isBuilt = item.status === 'built';
          return (
            <div
              key={item.name}
              className={`flex items-start justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                isBuilt
                  ? 'border-emerald-500/30 bg-emerald-500/5 text-zinc-900 dark:text-zinc-100'
                  : 'border-zinc-200/80 bg-white/80 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400'
              }`}
            >
              <div className="flex items-start gap-2">
                {isBuilt ? (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-300 dark:text-zinc-700" />
                )}
                <span>{item.name}</span>
              </div>
              <span
                className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                  isBuilt
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-zinc-200/70 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                }`}
              >
                {isBuilt ? 'Built' : 'Planned'}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-200/80 pt-3 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
        <span>
          Current safety boundary: read-only <code className="text-zinc-800 dark:text-zinc-200">gmail.readonly</code> scope ·{' '}
          <code className="text-zinc-800 dark:text-zinc-200">max_steps=5</code> · no write actions until approval gate is built.
        </span>
      </div>
    </div>
  );
}
