
import { StudentProfile, User } from "@/types";

type ProgramNoteKind = "QUESTION" | "SUGGESTION";

interface ProgramNoteEntry {
    id: number;
    product: string;
    author: string;
    kind: ProgramNoteKind;
    content: string;
    participantId: number;
    createdAt: string;
    updatedAt?: string | null;
  }

  interface ProgramChatMessage {
    id: number;
    product: string;
    from: "USER" | "SUB_ADMIN";
    content: string;
    participantId: number;
    createdAt: string;
  }

interface GuidanceProps {
    selectedCandidate: (User & StudentProfile) | null;
    questionDraft: string;
    setQuestionDraft: (draft: string) => void;
    suggestionDraft: string;
    setSuggestionDraft: (draft: string) => void;
    chatDraft: string;
    setChatDraft: (draft: string) => void;
    mockNotes: ProgramNoteEntry[];
    editingNoteId: number | null;
    editingNoteDraft: string;
    beginNoteEdit: (entry: ProgramNoteEntry) => void;
    cancelNoteEdit: () => void;
    handleUpdateNote: () => void;
    handleDeleteNote: (noteId: number) => void;
    mockChatMessages: ProgramChatMessage[];
    handleSubmitQuestion: (event: React.FormEvent) => void;
    handleSubmitSuggestion: (event: React.FormEvent) => void;
    handleSendChatMessage: (event: React.FormEvent) => void;
    setEditingNoteDraft: (draft: string) => void;
}

export function Guidance({
    selectedCandidate,
    questionDraft,
    setQuestionDraft,
    suggestionDraft,
    setSuggestionDraft,
    chatDraft,
    setChatDraft,
    mockNotes,
    editingNoteId,
    editingNoteDraft,
    beginNoteEdit,
    cancelNoteEdit,
    handleUpdateNote,
    handleDeleteNote,
    mockChatMessages,
    handleSubmitQuestion,
    handleSubmitSuggestion,
    handleSendChatMessage,
    setEditingNoteDraft,
}: GuidanceProps) {
    return (
        <div
            id="guidance"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2"
        >
            <h2 className="text-lg font-semibold text-slate-900">
                Program guidance & chat
            </h2>
            <p className="text-sm text-slate-500">
                Share interview questions or suggestions, and respond to users directly.
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
                <form onSubmit={handleSubmitQuestion} className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                        Target candidate: {selectedCandidate?.full_name ?? "Select a candidate"}
                    </p>
                    <label className="flex flex-col gap-2 text-xs font-semibold text-slate-600">
                        Add interview question
                        <textarea
                            value={questionDraft}
                            onChange={(event) => setQuestionDraft(event.target.value)}
                            rows={2}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                            placeholder="Example: Tell me about a time you resolved production downtime under pressure."
                            disabled={!selectedCandidate}
                        />
                    </label>
                    <button
                        type="submit"
                        disabled={questionDraft.trim().length === 0 || !selectedCandidate}
                        className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Publish question
                    </button>
                </form>
                <form onSubmit={handleSubmitSuggestion} className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                        Target candidate: {selectedCandidate?.full_name ?? "Select a candidate"}
                    </p>
                    <label className="flex flex-col gap-2 text-xs font-semibold text-slate-600">
                        Share suggestions / tips
                        <textarea
                            value={suggestionDraft}
                            onChange={(event) => setSuggestionDraft(event.target.value)}
                            rows={2}
                            className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                            placeholder="Example: Rehearse system design interviews with the capstone case studies."
                            disabled={!selectedCandidate}
                        />
                    </label>
                    <button
                        type="submit"
                        disabled={suggestionDraft.trim().length === 0 || !selectedCandidate}
                        className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Publish suggestion
                    </button>
                </form>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-900">Published guidance</h3>
                        <div className="flex items-center gap-3">
                            {selectedCandidate ? (
                                <span className="text-[11px] uppercase tracking-wide text-indigo-500">
                                    {selectedCandidate.full_name}
                                </span>
                            ) : null}
                            {mockNotes.length > 0 ? (
                                <span className="text-[11px] uppercase tracking-wide text-slate-400">
                                    {mockNotes.length} item{mockNotes.length === 1 ? "" : "s"}
                                </span>
                            ) : null}
                        </div>
                    </div>
                    <div className="mt-3 space-y-2 text-xs text-slate-600">
                        {mockNotes.length === 0 ? (
                            <p className="text-slate-400">
                                No notes yet. Publish interview questions or suggestions to guide users.
                            </p>
                        ) : (
                            mockNotes.map((entry) => {
                                const isEditing = editingNoteId === entry.id;
                                return (
                                    <div
                                        key={entry.id}
                                        className="rounded-lg border border-slate-200 bg-white p-3"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-semibold text-slate-800">
                                                {entry.kind === "QUESTION"
                                                    ? "Interview question"
                                                    : "Suggestion"}
                                            </p>
                                            <div className="flex items-center gap-2">
                                                {isEditing ? null : (
                                                    <button
                                                        type="button"
                                                        onClick={() => beginNoteEdit(entry)}
                                                        className="rounded-full border border-slate-300 px-3 py-1 text-[11px] font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                                                    >
                                                        Edit
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteNote(entry.id)}
                                                    className="rounded-full border border-rose-200 px-3 py-1 text-[11px] font-semibold text-rose-600 hover:border-rose-300 hover:bg-rose-50"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                        {isEditing ? (
                                            <>
                                                <textarea
                                                    value={editingNoteDraft}
                                                    onChange={(event) => setEditingNoteDraft(event.target.value)}
                                                    rows={3}
                                                    className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                                />
                                                <div className="mt-2 flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={handleUpdateNote}
                                                        disabled={editingNoteDraft.trim().length === 0}
                                                        className="rounded-full bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={cancelNoteEdit}
                                                        className="rounded-full border border-slate-300 px-3 py-1.5 text-[11px] font-semibold text-slate-600 hover:border-slate-400"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            <p className="mt-2 text-slate-600">{entry.content}</p>
                                        )}
                                        <p className="mt-2 text-[11px] text-slate-400">
                                            Created {new Date(entry.createdAt).toLocaleString("en-IN")}
                                            {entry.updatedAt
                                                ? ` | Updated ${new Date(entry.updatedAt).toLocaleString("en-IN")}`
                                                : ""}
                                        </p>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold text-slate-900">Chat</h3>
                    <div className="mt-3 flex h-40 flex-col gap-2 overflow-y-auto rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-600">
                        {mockChatMessages.length === 0 ? (
                            <p className="text-slate-400">No messages yet.</p>
                        ) : (
                            mockChatMessages.slice(-12).map((message) => (
                                <div
                                    key={message.id}
                                    className={`flex ${message.from === "SUB_ADMIN" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[80%] rounded-lg px-3 py-2 ${
                                            message.from === "SUB_ADMIN"
                                                ? "bg-indigo-600 text-white"
                                                : "bg-slate-200 text-slate-700"
                                            }`}
                                    >
                                        <p>{message.content}</p>
                                        <p className="mt-1 text-[10px] opacity-70">
                                            {new Date(message.createdAt).toLocaleTimeString("en-IN")}
                                        </p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    <form onSubmit={handleSendChatMessage} className="mt-3 flex flex-col gap-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                            <span>
                                Chatting with: {selectedCandidate?.full_name ?? "Select a candidate"}
                            </span>
                            {selectedCandidate ? (
                                <span className="text-slate-400">Status: {selectedCandidate.is_active ? "active" : "paused"}</span>
                            ) : null}
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                value={chatDraft}
                                onChange={(event) => setChatDraft(event.target.value)}
                                placeholder={
                                    selectedCandidate
                                        ? `Reply to ${selectedCandidate.full_name}...`
                                        : "Select a candidate to reply..."
                                }
                                className="flex-1 rounded-full border border-slate-300 px-3 py-2 text-xs text-slate-600 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                disabled={!selectedCandidate}
                            />
                            <button
                                type="submit"
                                disabled={chatDraft.trim().length === 0 || !selectedCandidate}
                                className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                Send
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
