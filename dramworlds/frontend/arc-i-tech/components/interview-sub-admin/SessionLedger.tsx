
import { Appointment, StudentProfile, User } from "@/types";
import Link from "next/link";

const formatDateTime = (input: string) =>
  new Date(input).toLocaleString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });


interface SessionLedgerProps {
    selectedCandidate: (User & StudentProfile) | null;
    candidateSessions: Appointment[];
}

export function SessionLedger({ selectedCandidate, candidateSessions }: SessionLedgerProps) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                    Session ledger for {selectedCandidate?.full_name ?? "candidate"}
                </h2>
                {selectedCandidate ? (
                    <Link
                        href={`/dashboard/candidate/${selectedCandidate.user_id}`}
                        className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 hover:border-indigo-300 hover:bg-white"
                    >
                        View candidate dashboard
                    </Link>
                ) : null}
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
                {candidateSessions.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
                        No sessions logged yet. Ask the program manager to schedule the first mock interview.
                    </p>
                ) : (
                    candidateSessions.map((session) => (
                        <div
                            key={session.appointment_id}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <p className="font-semibold text-slate-900">
                                        {session.notes}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {formatDateTime(session.start_time)}
                                    </p>
                                </div>
                                <span
                                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${session.status === "Completed"
                                            ? "bg-emerald-100 text-emerald-600"
                                            : session.status === "Scheduled"
                                                ? "bg-indigo-100 text-indigo-600"
                                                : session.status === "Cancelled"
                                                    ? "bg-slate-200 text-slate-600"
                                                    : "bg-rose-100 text-rose-600"
                                        }`}
                                >
                                    {session.status}
                                </span>
                            </div>
                            {session.notes ? (
                                <p className="mt-3 rounded-lg bg-white p-3 text-xs text-slate-500">
                                    Feedback: {session.notes}
                                </p>
                            ) : null}
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
