'use client';

import { useEffect, useState } from 'react';
import { Terminal, Play, Copy, Check, Activity } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getDictionary } from '@/i18n';
import { usePitWallStore } from '@/store/usePitWallStore';
import { playTactileClick } from '@/lib/pitWallAudio';

type ConsoleTab = 'orange' | 'motorsport' | 'academic';

export function TelemetryKernelConsole() {
  const locale = usePitWallStore((s) => s.locale);
  const audioEnabled = usePitWallStore((s) => s.audioEnabled);
  const dict = getDictionary(locale);

  const [activeTab, setActiveTab] = useState<ConsoleTab>('orange');
  const [isRunning, setIsRunning] = useState(false);
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [latencyMs, setLatencyMs] = useState('11.8');

  // Subtle live kernel latency jitter
  useEffect(() => {
    const id = window.setInterval(() => {
      const jitter = (11.4 + Math.random() * 1.1).toFixed(1);
      setLatencyMs(jitter);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const codeSnippets: Record<ConsoleTab, string> = {
    orange: `class OrangeCXCockpit:
    role       = "CX Cockpit Analytics"
    company    = "Orange España"
    pipelines  = ["SQL", "Python ETL", "Power BI DAX"]
    live_kpis  = ["NPS", "CSAT", "FCR", "SLA_Resolution"]

    def sync_executive_cockpit(self) -> dict:
        return {"status": "REAL_TIME_SYNC", "latency_ms": ${latencyMs}}`,

    motorsport: `{
  "driver_engineer": "Hugo Thibault",
  "major_endurance_win": "24h of Daytona Winner (iRacing)",
  "spa_24h_podium": "Top 3 Overall GT3 (Dynamic Weather)",
  "championship": "2024 FIA F4 Regional Tour Champion",
  "esports_peak": "Top 10 F1 Esports Spain (KR Gaming)",
  "empirical_track_tests": [
    "Formula 4 // Circuito del Jarama (-0.08s T1)",
    "GT3 Competition // Silverstone GP (>2.2G)",
    "McLaren Arctic // Ivalo Lapland (-22C, mu < 0.15)"
  ]
}`,

    academic: `SELECT
  engineer,
  institution,
  degree_track,
  core_domains
FROM engineering_kernel
WHERE engineer = 'Hugo Thibault'
  AND institution = '${SITE_CONFIG.universityName}'
  AND focus IN ('Data Science', 'Software Systems', 'Algorithms');`,
  };

  const handleRunKernel = () => {
    if (isRunning) return;
    if (audioEnabled) playTactileClick(1160, 0.035);

    setIsRunning(true);
    setVisibleLogs([]);

    const lines = dict.about.diagnosticOutput[activeTab];
    lines.forEach((line, idx) => {
      window.setTimeout(() => {
        if (audioEnabled) playTactileClick(880 + idx * 140, 0.022);
        setVisibleLogs((prev) => [...prev, line]);
        if (idx === lines.length - 1) {
          setIsRunning(false);
        }
      }, 220 * (idx + 1));
    });
  };

  const handleCopySnippet = async () => {
    if (audioEnabled) playTactileClick(1040);
    try {
      await navigator.clipboard.writeText(codeSnippets[activeTab]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const switchTab = (tab: ConsoleTab) => {
    if (audioEnabled) playTactileClick(960);
    setActiveTab(tab);
    setVisibleLogs([]);
    setIsRunning(false);
  };

  return (
    <div className="pit-panel overflow-hidden">
      {/* Top Kernel Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-carbon-950/95 px-4 py-3 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-titanium-100">
          <Terminal className="h-3.5 w-3.5 text-papaya" />
          <span className="tracking-wider">{dict.about.consoleTitle}</span>
        </div>

        <div className="flex items-center gap-3 text-[10px] tabular-telemetry">
          <span className="flex items-center gap-1 text-lidar">
            <Activity className="h-3 w-3" />
            {latencyMs} ms
          </span>
          <span className="text-telemetry-green">READY</span>
        </div>
      </div>

      {/* Interactive Module Tabs + Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between border-b border-white/10 bg-carbon-900/75">
        <div className="flex font-mono text-[11px]">
          {[
            { id: 'orange', label: 'orange_cx.py' },
            { id: 'motorsport', label: 'motorsport.json' },
            { id: 'academic', label: 'degree_core.sql' },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id as ConsoleTab)}
                className={`border-r border-white/10 px-3.5 py-2.5 transition-colors ${
                  selected
                    ? 'bg-papaya/15 font-semibold text-papaya'
                    : 'text-titanium-400 hover:text-titanium-100'
                }`}
                data-cursor="interactive"
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1.5">
          <button
            type="button"
            onClick={handleCopySnippet}
            className="flex h-7 w-7 items-center justify-center border border-white/10 bg-carbon-950 text-titanium-400 transition-colors hover:border-white/30 hover:text-titanium-100"
            aria-label="Copy snippet"
            data-cursor="interactive"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-telemetry-green" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleRunKernel}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 border border-papaya/60 bg-papaya/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-papaya transition-all hover:bg-papaya hover:text-carbon-950 disabled:opacity-50"
            data-cursor="interactive"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>
              {isRunning ? dict.about.runningLabel : dict.about.runDiagnosticLabel}
            </span>
          </button>
        </div>
      </div>

      {/* Code Viewport with Line Numbers */}
      <div className="grid grid-cols-[28px_1fr] bg-carbon-950/65 px-4 py-4 font-mono text-[11.5px] leading-6">
        <div
          className="select-none pr-2 text-right text-titanium-500/60 tabular-telemetry"
          aria-hidden="true"
        >
          {codeSnippets[activeTab].split('\n').map((_, idx) => (
            <div key={idx}>{String(idx + 1).padStart(2, '0')}</div>
          ))}
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap pl-2 text-titanium-200">
          {codeSnippets[activeTab]}
        </pre>
      </div>

      {/* Live Execution Telemetry Output Drawer */}
      {visibleLogs.length > 0 && (
        <div className="border-t border-white/10 bg-carbon-950/95 px-4 py-3 font-mono text-[11px] leading-5">
          {visibleLogs.map((logLine) => (
            <div
              key={logLine}
              className="flex items-start gap-2 text-telemetry-green"
            >
              <span className="text-papaya">›</span>
              <span>{logLine}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
