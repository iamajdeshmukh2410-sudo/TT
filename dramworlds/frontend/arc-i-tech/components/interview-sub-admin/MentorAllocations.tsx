
import { MentorProfile, User } from "@/types";
import { ChevronDown } from "lucide-react";

interface MentorAllocationsProps {
  interviewerRoster: (User & MentorProfile)[];
}

export function MentorAllocations({ interviewerRoster }: MentorAllocationsProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Mentor allocations
      </h2>
      <p className="text-sm text-slate-500">
        View load, satisfaction, and core skills by interviewer.
      </p>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        {interviewerRoster.map((mentor) => {
          const assigned = 0; // Placeholder
          return (
            <div
              key={mentor.user_id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-slate-900">{mentor.full_name}</p>
                <span className="text-xs text-slate-500">
                  {assigned} candidate{assigned === 1 ? "" : "s"}
                </span>
              </div>
              <p className="text-[11px] uppercase tracking-wide text-slate-400">
                {/* Role, total sessions, and rating need to be added to the new model */}
                MENTOR â€¢ 0 sessions â€¢ 0/5
              </p>
              <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-slate-500">
                {Array.isArray(mentor.expertise_tags) && mentor.expertise_tags.map((skill: string) => (
                  <span key={`${mentor.user_id}-${skill}`} className="rounded-full bg-white px-2 py-1">
                    {skill}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-500"
              >
                Manage sessions
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
