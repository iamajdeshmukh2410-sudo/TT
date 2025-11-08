
interface DashboardAccessRequest {
    id: number;
    product: string;
    status: string;
    submittedAt: string;
    decidedAt?: string | null;
    note?: string | null;
  }

interface ApprovalsProps {
    relevantRequests: DashboardAccessRequest[];
    handleRequestDecision: (requestId: number, status: "APPROVED" | "REJECTED") => void;
}

export function Approvals({ relevantRequests, handleRequestDecision }: ApprovalsProps) {
    return (
        <div
            id="approvals"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
            <h2 className="text-lg font-semibold text-slate-900">
                Dashboard approval queue
            </h2>
            <p className="text-sm text-slate-500">
                Review user requests for the mock interview workspace. Approve to unlock dashboards, or reject with a note.
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
                {relevantRequests.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4">
                        No pending requests right now. You will see new submissions as soon as users opt in.
                    </p>
                ) : (
                    relevantRequests.map((request) => (
                        <div
                            key={request.id}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <p className="font-semibold text-slate-900">
                                        Request #{request.id}
                                    </p>
                                    <p className="text-[11px] text-slate-400">
                                        Submitted {new Date(request.submittedAt).toLocaleString("en-IN")}
                                    </p>
                                </div>
                                <span
                                    className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${request.status === "APPROVED"
                                            ? "bg-emerald-100 text-emerald-600"
                                            : request.status === "REJECTED"
                                                ? "bg-rose-100 text-rose-600"
                                                : "bg-amber-100 text-amber-600"
                                        }`}
                                >
                                    {request.status.toLowerCase()}
                                </span>
                            </div>
                            {request.decidedAt ? (
                                <p className="mt-1 text-[11px] text-slate-400">
                                    Updated {new Date(request.decidedAt).toLocaleString("en-IN")}
                                </p>
                            ) : null}
                            {request.status === "PENDING" && (
                                <div className="mt-3 flex gap-2 text-xs">
                                    <button
                                        type="button"
                                        onClick={() => handleRequestDecision(request.id, "APPROVED")}
                                        className="flex-1 rounded-full bg-emerald-600 px-3 py-2 font-semibold text-white hover:bg-emerald-500"
                                    >
                                        Approve
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleRequestDecision(request.id, "REJECTED")}
                                        className="flex-1 rounded-full border border-rose-300 bg-rose-50 px-3 py-2 font-semibold text-rose-600 hover:bg-rose-100"
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
