
import { MentorProfile, User } from "@/types";

type ProgramMeetStatus = "SCHEDULED" | "LIVE" | "ENDED";

interface ProgramMeetSession {
    id: number;
    product: string;
    title: string;
    agenda: string;
    hostId: number;
    hostName: string;
    startAt: string;
    createdAt: string;
    updatedAt: string;
    status: ProgramMeetStatus;
    meetingLink: string;
  }

interface MeetStudioProps {
    activeMeet: ProgramMeetSession | null;
    meetCopied: boolean;
    creationDisabled: boolean;
    meetTopic: string;
    setMeetTopic: (topic: string) => void;
    meetAgenda: string;
    setMeetAgenda: (agenda: string) => void;
    meetHostId: number;
    setMeetHostId: (id: number) => void;
    meetStartAt: string;
    setMeetStartAt: (date: string) => void;
    interviewerRoster: (User & MentorProfile)[];
    handleCreateMeet: (event: React.FormEvent) => void;
    handleCopyMeetLink: () => void;
    handleStartMeet: () => void;
    handleEndMeet: () => void;
    handleResetMeet: () => void;
}

export function MeetStudio({
    activeMeet,
    meetCopied,
    creationDisabled,
    meetTopic,
    setMeetTopic,
    meetAgenda,
    setMeetAgenda,
    meetHostId,
    setMeetHostId,
    meetStartAt,
    setMeetStartAt,
    interviewerRoster,
    handleCreateMeet,
    handleCopyMeetLink,
    handleStartMeet,
    handleEndMeet,
    handleResetMeet,
}: MeetStudioProps) {
    return (
        <div className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
                Google Meet studio
            </h2>
            <p className="text-sm text-slate-500">
                Launch a live mock interview room, share the Meet link, and monitor call status.
            </p>
            <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                <div
                    id="meet-studio"
                    className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                >
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-500 to-indigo-400 text-white shadow-inner">
                        <div className="absolute inset-0 opacity-25 mix-blend-overlay">
                            <div className="h-full w-full bg-[radial-gradient(circle_at_top,_#ffffff33,_transparent_60%)]" />
                        </div>
                        <div className="relative flex h-full flex-col justify-between p-4">
                            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide">
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400 drop-shadow-sm" />
                                    {activeMeet
                                        ? activeMeet.status === "LIVE"
                                            ? "Live now"
                                            : activeMeet.status === "SCHEDULED"
                                                ? "Scheduled"
                                                : "Ended"
                                        : "Idle"}
                                </span>
                                <span>{new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">
                                    {activeMeet ? activeMeet.title : "No active session"}
                                </h3>
                                <p className="mt-1 text-xs text-indigo-100">
                                    {activeMeet
                                        ? `Hosted by ${activeMeet.hostName}`
                                        : "Create a meeting to unlock the virtual room preview."}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2 text-xs text-slate-600">
                        {activeMeet ? (
                            <>
                                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wide">
                                    <span className="rounded-full bg-slate-200 px-3 py-1 text-slate-700">
                                        Starts {new Date(activeMeet.startAt).toLocaleString("en-IN")}
                                    </span>
                                    <span className="rounded-full bg-slate-200 px-3 py-1 text-slate-700">
                                        Host Â· {activeMeet.hostName}
                                    </span>
                                    <span className="rounded-full bg-slate-200 px-3 py-1 text-slate-700">
                                        Status Â· {activeMeet.status.toLowerCase()}
                                    </span>
                                </div>
                                {activeMeet.agenda ? (
                                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                                            Agenda
                                        </p>
                                        <p className="mt-1 whitespace-pre-line text-slate-600">{activeMeet.agenda}</p>
                                    </div>
                                ) : null}
                                <div className="flex flex-wrap items-center gap-2">
                                    <a
                                        href={activeMeet.meetingLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                                    >
                                        Join Meet
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleCopyMeetLink}
                                        className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 hover:border-indigo-300 hover:text-indigo-700"
                                        disabled={!activeMeet}
                                    >
                                        {meetCopied ? "Link copied!" : "Copy link"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleStartMeet}
                                        disabled={!activeMeet || activeMeet.status === "LIVE"}
                                        className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        Go live
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleEndMeet}
                                        disabled={!activeMeet || activeMeet.status === "ENDED"}
                                        className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        End session
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleResetMeet}
                                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:border-slate-400 hover:text-slate-700"
                                    >
                                        Clear meeting
                                    </button>
                                </div>
                            </>
                        ) : (
                            <p className="rounded-lg border border-dashed border-slate-300 bg-white p-3 text-slate-500">
                                No Meet session scheduled. Use the form to create a Google Meet link and notify the candidate through chat.
                            </p>
                        )}
                    </div>
                </div>
                <form
                    onSubmit={handleCreateMeet}
                    className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600"
                >
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900">Schedule new session</h3>
                        <p className="text-[11px] text-slate-500">
                            Configure the Meet title, start time, and host. Existing sessions must be ended before creating another.
                        </p>
                    </div>
                    <label className="flex flex-col gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Session title
                        <input
                            value={meetTopic}
                            onChange={(event) => setMeetTopic(event.target.value)}
                            placeholder="Mock interview â€” system design focus"
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                            disabled={creationDisabled}
                        />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Start time
                        <input
                            type="datetime-local"
                            value={meetStartAt}
                            onChange={(event) => setMeetStartAt(event.target.value)}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                            disabled={creationDisabled}
                        />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Host
                        <select
                            value={meetHostId}
                            onChange={(event) => setMeetHostId(Number(event.target.value))}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                            disabled={creationDisabled}
                        >
                            {interviewerRoster.map((profile) => (
                                <option key={profile.user_id} value={profile.user_id}>
                                    {profile.full_name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Agenda / notes
                        <textarea
                            value={meetAgenda}
                            onChange={(event) => setMeetAgenda(event.target.value)}
                            rows={3}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                            placeholder="Warm-up: 10 mins behavioral â€¢ System design deep dive â€¢ Offer debrief"
                            disabled={creationDisabled}
                        />
                    </label>
                    <button
                        type="submit"
                        disabled={creationDisabled}
                        className="w-full rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {creationDisabled ? "End current session to schedule" : "Create Google Meet"}
                    </button>
                </form>
            </div>
        </div>
    )
}
