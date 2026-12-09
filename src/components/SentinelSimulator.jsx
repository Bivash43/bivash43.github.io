import { useState, useEffect } from 'react';
import { Play, ShieldAlert, ShieldCheck, Activity } from 'lucide-react';

const NODES = [
  { id: 'api', label: 'Spring Boot', sub: 'JWT + Outbox' },
  { id: 'redis', label: 'Redis Guard', sub: '<5ms Velocity' },
  { id: 'kafka', label: 'Kafka (32p)', sub: 'Async Stream' },
  { id: 'ml', label: 'XGBoost ML', sub: 'MLflow Batch' },
  { id: 'pg', label: 'PostgreSQL', sub: 'Audit Persist' },
];

export default function SentinelSimulator() {
  const [mode, setMode] = useState('normal'); // 'normal' | 'fraud'
  const [activeStep, setActiveStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState({
    status: 'APPROVED',
    latency: '3.8ms',
    score: '0.04',
  });

  useEffect(() => {
    if (!running) return;
    const maxStep = mode === 'fraud' ? 4 : 4;
    if (activeStep >= maxStep) {
      const doneTimer = setTimeout(() => {
        setRunning(false);
        setResult(
          mode === 'fraud'
            ? { status: 'FRAUD_FLAGGED', latency: '4.1ms', score: '0.94' }
            : { status: 'APPROVED', latency: '3.6ms', score: '0.04' }
        );
      }, 360);
      return () => clearTimeout(doneTimer);
    }

    const timer = setTimeout(() => {
      setActiveStep((prev) => prev + 1);
    }, 340);

    return () => clearTimeout(timer);
  }, [running, activeStep, mode]);

  const runSimulation = (nextMode) => {
    setMode(nextMode);
    setActiveStep(0);
    setRunning(true);
  };

  return (
    <div className="mt-5 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
          <Activity className="h-3.5 w-3.5 text-emerald-500" />
          <span>EVENT PIPELINE SIMULATOR</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => runSimulation('normal')}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 transition hover:bg-emerald-500/20 disabled:opacity-50 dark:text-emerald-300"
          >
            <Play className="h-3 w-3" />
            Normal Tx
          </button>
          <button
            type="button"
            onClick={() => runSimulation('fraud')}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 font-mono text-[11px] font-medium text-rose-700 transition hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-300"
          >
            <ShieldAlert className="h-3 w-3" />
            Fraud Burst
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {NODES.map((node, index) => {
          const isCurrent = running && activeStep === index;
          const isPassed = activeStep > index || (!running && activeStep === 4);
          const isAlert = mode === 'fraud' && (index === 1 || index === 3 || index === 4) && (isCurrent || isPassed);

          return (
            <div
              key={node.id}
              className={`relative rounded-xl border px-2.5 py-2 transition-all duration-300 ${
                isCurrent
                  ? isAlert
                    ? 'scale-[1.03] border-rose-500 bg-rose-500/15 shadow-sm shadow-rose-500/20'
                    : 'scale-[1.03] border-emerald-500 bg-emerald-500/15 shadow-sm shadow-emerald-500/20'
                  : isPassed
                  ? isAlert
                    ? 'border-rose-500/40 bg-rose-500/5'
                    : 'border-emerald-500/40 bg-emerald-500/5'
                  : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/90'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-zinc-400">0{index + 1}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    isCurrent
                      ? isAlert
                        ? 'animate-ping bg-rose-500'
                        : 'animate-ping bg-emerald-500'
                      : isPassed
                      ? isAlert
                        ? 'bg-rose-500'
                        : 'bg-emerald-500'
                      : 'bg-zinc-300 dark:bg-zinc-700'
                  }`}
                />
              </div>
              <div className="mt-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {node.label}
              </div>
              <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                {node.sub}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-3 font-mono text-xs dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          {result.status === 'FRAUD_FLAGGED' ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/15 px-2 py-0.5 text-rose-700 dark:text-rose-300">
              <ShieldAlert className="h-3.5 w-3.5" />
              {running ? 'SCORING...' : result.status}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {running ? 'SCORING...' : result.status}
            </span>
          )}
        </div>
        <div className="flex items-center gap-4 text-[11px] text-zinc-600 dark:text-zinc-400">
          <span>
            p95: <strong className="text-zinc-900 dark:text-zinc-100">{result.latency}</strong>
          </span>
          <span>
            Risk Score: <strong className="text-zinc-900 dark:text-zinc-100">{result.score}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
