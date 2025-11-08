
import { MockResource } from "@/types";
import { BookOpen, CheckCircle2, Clipboard, Users2 } from "lucide-react";
import Link from "next/link";

interface ResourceLibraryProps {
    resources: MockResource[];
}

export function ResourceLibrary({ resources }: ResourceLibraryProps) {
    return (
        <section
            id="resources"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                    Resource library & playbooks
                </h2>
                <Link
                    href="/super-admin/mock-interviews"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                >
                    Sync with super admin
                </Link>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3 text-sm text-slate-600">
                {resources.map((resource) => (
                    <a
                        key={resource.id}
                        href={resource.url}
                        className="group rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-indigo-200 hover:bg-white"
                    >
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
                            {resource.type === "DOC" ? (
                                <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
                            ) : resource.type === "TEMPLATE" ? (
                                <Clipboard className="h-3.5 w-3.5 text-indigo-500" />
                            ) : resource.type === "CHECKLIST" ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-indigo-500" />
                            ) : (
                                <Users2 className="h-3.5 w-3.5 text-indigo-500" />
                            )}
                            {resource.type.toLowerCase()}
                        </div>
                        <p className="mt-2 text-sm font-semibold text-slate-900 group-hover:text-indigo-600">
                            {resource.title}
                        </p>
                        {resource.description ? (
                            <p className="mt-1 text-xs text-slate-500">{resource.description}</p>
                        ) : null}
                        <p className="mt-3 text-[11px] text-slate-400">
                            Updated {new Date(resource.updatedAt).toLocaleDateString("en-IN")}
                        </p>
                    </a>
                ))}
            </div>
        </section>
    )
}
