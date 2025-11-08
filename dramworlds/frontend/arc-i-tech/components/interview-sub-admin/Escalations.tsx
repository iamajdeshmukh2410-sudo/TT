
import { MockEscalation, StudentProfile, User } from "@/types";
import { AlertTriangle } from "lucide-react";

interface EscalationsProps {
    escalations: MockEscalation[];
    candidateRoster: (User & StudentProfile)[];
}

export function Escalations({ escalations, candidateRoster }: EscalationsProps) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
                Escalations & risks
            </h2>
            <p className="text-sm text-slate-500">
                Coordinate with super admin when intervention is required.
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
                {escalations.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
                        No escalations logged. Keep monitoring for candidate blockers or interviewer load issues.
                    </p>
                ) : (
                    escalations.map((item) => {
                        const candidate = candidateRoster.find(
                            (profile) => profile.user_id === item.candidateId,
                        );
                        return (
                            <div
                                key={item.id}
                                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <p className="font-semibold text-slate-900">
                                        {candidate?.full_name ?? "Candidate"}
                                    </p>
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${item.priority === "HIGH"
                                                ? "bg-rose-100 text-rose-600"
                                                : item.priority === "MEDIUM"
                                                    ? "bg-amber-100 text-amber-600"
                                                    : "bg-slate-200 text-slate-600"
                                            }`}
                                    >
                                        <AlertTriangle className="h-3.5 w-3.5" />
                                        {item.priority.toLowerCase()}
                                    </span>
                                </div>
                                <p className="mt-2 text-xs text-slate-500">{item.issue}</p>
                                <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                                    <span>Owner: {item.owner ?? "Unassigned"}</span>
                                    <span>Status: {item.status.toLowerCase()}</span>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    )
}
