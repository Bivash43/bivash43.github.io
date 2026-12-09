import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import BentoCard from './components/BentoCard';
import SentinelSimulator from './components/SentinelSimulator';
import XaiDriftVisualizer from './components/XaiDriftVisualizer';
import PersonalAssistantPreview from './components/PersonalAssistantPreview';
import ProjectModal from './components/ProjectModal';
import {
  profile,
  projects,
  experience,
  education,
  skillCategories,
} from './data/portfolio';

function useLondonClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: profile.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime(new Date().toLocaleTimeString());
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState('Backend & APIs');
  const [activeProject, setActiveProject] = useState(null);
  const londonTime = useLondonClock();

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const sentinel = projects.find((p) => p.id === 'sentinel');
  const xaiDrift = projects.find((p) => p.id === 'xai-drift-audit');
  const assistant = projects.find((p) => p.id === 'personal-assistant');

  const skillTabOptions = [...skillCategories.map((c) => c.category), 'All'];
  const activeSkillsForTab =
    skillCategories.find((c) => c.category === activeSkillCategory)?.skills || [];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="bento-grid-bg min-h-screen">
        {/* Top Floating Glass Navbar */}
        <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-zinc-50/80 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <a href="#overview" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 font-mono text-xs font-bold text-emerald-400 dark:bg-zinc-100 dark:text-zinc-950">
                {profile.initials}
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold tracking-tight">{profile.name}</div>
                <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {profile.role}
                </div>
              </div>
            </a>

            <nav className="hidden items-center gap-1 rounded-full border border-zinc-200/80 bg-white/80 p-1 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900/80 md:flex">
              {[
                { label: 'Overview', href: '#overview' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Stack', href: '#stack' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3.5 py-1.5 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-zinc-200 bg-white p-2 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-zinc-200 bg-white p-2 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setDark((d) => !d)}
                aria-label="Toggle theme"
                className="rounded-full border border-zinc-200 bg-white p-2 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Bento Canvas */}
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* HERO IDENTITY TILE */}
            <BentoCard
              id="overview"
              className="lg:col-span-8 lg:p-8"
              spotlightColor="rgba(16, 185, 129, 0.16)"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    {profile.availability}
                  </div>

                  <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
                    Hi, I’m {profile.name}.
                    <span className="mt-1 block text-zinc-500 dark:text-zinc-400">
                      {profile.specialty}.
                    </span>
                  </h1>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {profile.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
                  >
                    Explore Systems
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2.5 font-mono text-xs font-medium text-zinc-800 transition hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-500"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Copied {profile.email}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {profile.email}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </BentoCard>

            {/* TELEMETRY & KPI TILE */}
            <BentoCard
              className="lg:col-span-4"
              delay={0.05}
              spotlightColor="rgba(6, 182, 212, 0.14)"
            >
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="flex items-center justify-between border-b border-zinc-200/80 pb-4 dark:border-zinc-800">
                  <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <MapPin className="h-4 w-4 text-emerald-500" />
                    <span>{profile.location}</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                    <Clock className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{londonTime || '--:--:--'} UK</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {profile.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                      <div>
                        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          {metric.label}
                        </div>
                        <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          {metric.detail}
                        </div>
                      </div>
                      <div className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BentoCard>

            {/* SECTION HEADER: FEATURED SYSTEMS */}
            <div id="projects" className="scroll-mt-24 pt-4 lg:col-span-12">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    Featured Systems & Research
                  </div>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                    Interactive Engineering Showcase
                  </h2>
                </div>
                <p className="max-w-md text-xs text-zinc-500 dark:text-zinc-400">
                  Simulate Project Sentinel’s fraud pipeline, track early-stage dissertation progress
                  on XAI Drift Audit, and inspect the live roadmap of personal-assistant.
                </p>
              </div>
            </div>

            {/* PROJECT 1: SENTINEL SYSTEM */}
            <BentoCard
              className="lg:col-span-7"
              delay={0.05}
              spotlightColor="rgba(16, 185, 129, 0.16)"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <Shield className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-zinc-950 dark:text-white">
                          {sentinel.title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {sentinel.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                      {sentinel.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {sentinel.summary}
                  </p>

                  <SentinelSimulator />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {sentinel.tech.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(sentinel)}
                      className="rounded-full border border-zinc-300 px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      Inspect Architecture
                    </button>
                    <a
                      href={sentinel.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </BentoCard>

            {/* PROJECT 2: XAI DRIFT AUDIT (UNDER PROGRESS) */}
            <BentoCard
              className="lg:col-span-5"
              delay={0.1}
              spotlightColor="rgba(6, 182, 212, 0.16)"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                        <Cpu className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-zinc-950 dark:text-white">
                          {xaiDrift.title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {xaiDrift.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-700 dark:text-cyan-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-500" />
                      {xaiDrift.status}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {xaiDrift.summary}
                  </p>

                  <XaiDriftVisualizer roadmap={xaiDrift.roadmap} />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {xaiDrift.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(xaiDrift)}
                      className="rounded-full border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                    >
                      Details
                    </button>
                    <a
                      href={xaiDrift.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
                    >
                      GitHub
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </BentoCard>

            {/* PROJECT 3: PERSONAL ASSISTANT (README PROGRESS TRACKER) */}
            <BentoCard
              className="lg:col-span-12"
              delay={0.12}
              spotlightColor="rgba(245, 158, 11, 0.14)"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-zinc-950 dark:text-white">
                        {assistant.title}
                      </h3>
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
                        {assistant.status}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {assistant.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveProject(assistant)}
                    className="rounded-full border border-zinc-300 px-3.5 py-1.5 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    Inspect Architecture
                  </button>
                  <a
                    href={assistant.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-300"
                  >
                    GitHub
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <p className="mt-3 max-w-4xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {assistant.summary}
              </p>

              <PersonalAssistantPreview phases={assistant.progressPhases} />

              <div className="mt-4 flex flex-wrap gap-1.5">
                {assistant.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </BentoCard>

            {/* HIGHLIGHTED EXPERIENCE TILE: AMNIL TECHNOLOGIES */}
            <BentoCard
              id="experience"
              className="scroll-mt-24 lg:col-span-8"
              delay={0.08}
              spotlightColor="rgba(16, 185, 129, 0.16)"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-5 w-5 text-emerald-500" />
                  <h2 className="text-xl font-bold">Professional Experience</h2>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  {experience.period} · {experience.duration}
                </span>
              </div>

              <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.06] via-zinc-50/90 to-zinc-50/90 p-5 dark:from-emerald-500/[0.08] dark:via-zinc-950/70 dark:to-zinc-950/70">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white">
                      {experience.role}
                    </h3>
                    <div className="mt-0.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      {experience.company} · {experience.location}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {experience.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-zinc-200/80 bg-white/90 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/80"
                    >
                      <div className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400 sm:text-xl">
                        {item.value}
                      </div>
                      <div className="text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
                        {item.label}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                        {item.note}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {experience.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </BentoCard>

            {/* EDUCATION & RESEARCH TILE */}
            <BentoCard
              className="lg:col-span-4"
              delay={0.12}
              spotlightColor="rgba(6, 182, 212, 0.14)"
            >
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="h-5 w-5 text-cyan-500" />
                    <h2 className="text-xl font-bold">Research & Education</h2>
                  </div>

                  <div className="mt-4 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      Current Postgraduate Research
                    </div>
                    <h3 className="mt-1 text-base font-bold text-zinc-950 dark:text-white">
                      {education.degree}
                    </h3>
                    <div className="mt-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {education.institution} · {education.location}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-700 dark:text-cyan-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-500" />
                      Dissertation: {education.dissertation}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {education.focus}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    <Terminal className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Engineering Ethos</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Build persistence-first, observable systems where resilience, security, and
                    measurable latency come before hype.
                  </p>
                </div>
              </div>
            </BentoCard>

            {/* INTERACTIVE SKILL MATRIX (Backend & APIs default, All last with grouped grid layout) */}
            <BentoCard
              id="stack"
              className="scroll-mt-24 lg:col-span-7"
              delay={0.08}
              spotlightColor="rgba(16, 185, 129, 0.12)"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-5 w-5 text-emerald-500" />
                  <h2 className="text-xl font-bold">Technical Stack</h2>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skillTabOptions.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveSkillCategory(cat)}
                      className={`rounded-full px-3 py-1 font-mono text-[11px] transition ${
                        activeSkillCategory === cat
                          ? 'bg-zinc-900 font-semibold text-white dark:bg-emerald-400 dark:text-zinc-950'
                          : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {activeSkillCategory === 'All' ? (
                <motion.div
                  key="all-grouped-layout"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 grid gap-3 sm:grid-cols-2"
                >
                  {skillCategories.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                      <div className="mb-2.5 flex items-center justify-between border-b border-zinc-200/70 pb-1.5 dark:border-zinc-800">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          {group.category}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-400">
                          {group.skills.length}
                        </span>
                      </div>
                      <ul className="space-y-1.5">
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-center gap-2 font-mono text-xs text-zinc-700 dark:text-zinc-300"
                          >
                            <span className="h-1 w-1 rounded-full bg-emerald-500" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={activeSkillCategory}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 flex flex-wrap gap-2.5"
                >
                  {activeSkillsForTab.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200/90 bg-zinc-50 px-3.5 py-2 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {skill}
                    </span>
                  ))}
                </motion.div>
              )}
            </BentoCard>

            {/* CONTACT & CONNECT TILE */}
            <BentoCard
              id="contact"
              className="scroll-mt-24 lg:col-span-5"
              delay={0.12}
              spotlightColor="rgba(16, 185, 129, 0.18)"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    Let’s Build Something Reliable
                  </div>
                  <h2 className="mt-2 text-2xl font-bold">Get in Touch</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Interested in backend architecture, distributed systems, or applied AI research?
                    Reach out directly — I respond promptly.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center justify-between rounded-2xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {profile.email}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </BentoCard>
          </div>

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/70 pt-6 font-mono text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400">
            <span>
              © {new Date().getFullYear()} {profile.name} — Software Engineer
            </span>
            <span>Built with React · Vite · Tailwind CSS</span>
          </footer>
        </main>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
