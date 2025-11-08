
import { StudentProfile, User } from "@/types";

interface PipelineProps {
  candidateRoster: (User & StudentProfile)[];
  selectedCandidate: (User & StudentProfile) | null;
  setSelectedCandidate: (candidate: (User & StudentProfile)) => void;
}

export function Pipeline({ candidateRoster, selectedCandidate, setSelectedCandidate }: PipelineProps) {
  return (
    <section
      id="pipeline"
      className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Candidate pipeline
        </h2>
        <p className="text-sm text-slate-500">
          Select a candidate to review their recent sessions, upcoming commitments, and progress metrics.
        </p>
        <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
          {candidateRoster.map((candidate) => {
            const progressPercent = 75; // Placeholder
            const active = selectedCandidate?.user_id === candidate.user_id;
            return (
              <button
                key={candidate.user_id}
                type="button"
                onClick={() => setSelectedCandidate(candidate)}
                className={`rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-indigo-300 bg-indigo-50"
                    : "border-slate-200 bg-slate-50 hover:border-indigo-200 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-slate-900">
                    {candidate.full_name}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      candidate.is_active
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    {candidate.is_active ? "active" : "paused"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Target role: {candidate.interests?.targetRole ?? 'N/A'}
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-slate-500">
                  {candidate.interests?.tags?.map((tag: string) => (
                    <span key={`${candidate.user_id}-${tag}`} className="rounded-full bg-white px-2 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  {/* Mentor assignment needs to be modeled */}
                  <span>Mentor: TBD</span>
                  {/* Next session needs to be modeled */}
                  <span>Next session: TBD</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
