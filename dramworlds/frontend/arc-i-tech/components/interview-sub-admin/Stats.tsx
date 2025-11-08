
import { useMemo } from "react";
import { Appointment, StudentProfile } from "@/types";

interface StatsProps {
  candidateRoster: (StudentProfile & { is_active: boolean })[];
  sessionLedger: Appointment[];
}

export function Stats({ candidateRoster, sessionLedger }: StatsProps) {
  const stats = useMemo(() => {
    const totalCandidates = candidateRoster.length;
    const active = candidateRoster.filter(c => c.is_active).length;
    const paused = totalCandidates - active;
    // This is a placeholder. Progress score needs to be added to the new model.
    const averageProgress = 75;
    return [
      {
        label: "Active candidates",
        value: active,
        delta: `${paused} paused`,
      },
      {
        label: "Average progress",
        value: `${Math.round(averageProgress)}%`,
        delta: "Across all active cohorts",
      },
      {
        label: "Upcoming sessions",
        value: sessionLedger.filter((record) => record.status === "Scheduled").length,
        delta: "Next 7 days scheduled",
      },
      {
        label: "Open escalations",
        value: 0, // Placeholder
        delta: "Handle before end of week",
      },
    ];
  }, [candidateRoster, sessionLedger]);

  return (
    <section
      id="stats"
      className="grid gap-4 md:grid-cols-4"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-[11px] uppercase tracking-wide text-slate-400">
            {stat.label}
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{stat.value}</p>
          <p className="text-xs text-slate-500">{stat.delta}</p>
        </div>
      ))}
    </section>
  );
}
