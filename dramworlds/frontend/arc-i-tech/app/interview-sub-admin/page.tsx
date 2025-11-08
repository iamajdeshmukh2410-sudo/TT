'use client';

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  // New types
  User,
  MentorProfile,
  StudentProfile,
  Appointment,
  MentorAvailability,
  MockEscalation,
  MockResource,
} from "@/types";
import {
  DashboardSidebar,
  type DashboardSidebarItem,
} from "@/components/DashboardSidebar";
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Calendar,
  ClipboardList,
  LayoutDashboard,
  MessageSquare,
  Users2,
  Video,
} from "lucide-react";
import { Stats } from "@/components/interview-sub-admin/Stats";
import { Pipeline } from "@/components/interview-sub-admin/Pipeline";
import { MentorAllocations } from "@/components/interview-sub-admin/MentorAllocations";
import { Approvals } from "@/components/interview-sub-admin/Approvals";
import { MeetStudio } from "@/components/interview-sub-admin/MeetStudio";

// --- API Simulation ---

// Combine User and MentorProfile to create a more complete Interviewer object
const interviewers: (User & MentorProfile)[] = [
  {
    user_id: 1,
    email: "ananya.sharma@example.com",
    full_name: "Ananya Sharma",
    created_at: "2025-01-15T09:00:00.000Z",
    last_login: "2025-11-08T10:00:00.000Z",
    is_active: true,
    mentor_profile_id: 1,
    bio: "Lead interviewer with a passion for system design.",
    expertise_tags: ["System design", "Career coaching"],
    linkedin_url: "https://linkedin.com/in/ananya-sharma",
  },
  {
    user_id: 2,
    email: "rahul.mehta@example.com",
    full_name: "Rahul Mehta",
    created_at: "2025-02-20T11:00:00.000Z",
    last_login: "2025-11-07T14:00:00.000Z",
    is_active: true,
    mentor_profile_id: 2,
    bio: "DSA expert and observability enthusiast.",
    expertise_tags: ["DSA", "Observability"],
    linkedin_url: "https://linkedin.com/in/rahul-mehta",
  },
];

// Combine User and StudentProfile for Candidates
const candidates: (User & StudentProfile)[] = [
  {
    user_id: 101,
    email: "kiran.patel@example.com",
    full_name: "Kiran Patel",
    created_at: "2025-09-01T10:00:00.000Z",
    last_login: "2025-11-05T11:00:00.000Z",
    is_active: true,
    student_profile_id: 101,
    student_identifier: "S101",
    education_level: "Undergraduate",
    interests: {
      targetRole: "Senior Backend Engineer",
      tags: ["Java", "Microservices"],
    },
  },
  {
    user_id: 102,
    email: "neha.gupta@example.com",
    full_name: "Neha Gupta",
    created_at: "2025-09-05T14:00:00.000Z",
    last_login: "2025-11-06T15:00:00.000Z",
    is_active: true,
    student_profile_id: 102,
    student_identifier: "S102",
    education_level: "Postgraduate",
    interests: {
      targetRole: "Product Manager",
      tags: ["Customer Discovery", "Roadmaps"],
    },
  },
];

const appointments: Appointment[] = [
    {
        appointment_id: 501,
        service_id: 1,
        mentor_user_id: 1,
        start_time: "2025-11-03T10:00:00.000Z",
        end_time: "2025-11-03T11:00:00.000Z",
        status: "Scheduled",
        meeting_link: "https://meet.google.com/abc-def-ghi",
        notes: "System Design Interview",
    },
    {
        appointment_id: 502,
        service_id: 1,
        mentor_user_id: 2,
        start_time: "2025-10-29T14:30:00.000Z",
        end_time: "2025-10-29T15:30:00.000Z",
        status: "Completed",
        meeting_link: "https://meet.google.com/jkl-mno-pqr",
        notes: "Behavioral Interview. Impactful STAR stories. Refine conflict resolution framing.",
    },
];

const mentorAvailabilities: MentorAvailability[] = [
    {
        availability_id: 1,
        mentor_user_id: 1,
        start_time: "2025-11-10T09:00:00.000Z",
        end_time: "2025-11-10T12:00:00.000Z",
        status: "OPEN",
    },
    {
        availability_id: 2,
        mentor_user_id: 2,
        start_time: "2025-11-11T14:00:00.000Z",
        end_time: "2025-11-11T17:00:00.000Z",
        status: "PARTIALLY_BOOKED",
    },
];

const escalations: MockEscalation[] = [
    {
      id: 801,
      candidateId: 101,
      priority: "HIGH",
      issue: "Candidate paused due to offer stage; needs resume refresh before reactivation.",
      status: "OPEN",
      createdAt: "2025-10-25T10:00:00.000Z",
      owner: "Ananya Sharma",
    },
    {
      id: 802,
      candidateId: 102,
      priority: "MEDIUM",
      issue: "Repeated reschedules for weekday slots.",
      status: "TRACKING",
      createdAt: "2025-10-20T08:30:00.000Z",
      owner: "Program Ops",
    },
  ];
  
  const resources: MockResource[] = [
    {
      id: 901,
      title: "Mock interviewer SOP",
      type: "DOC",
      url: "https://example.com/resources/mock-interviewer-sop.pdf",
      description: "Weekly checklist for interviewers: pre-read, scoring, feedback.",
      updatedAt: "2025-10-15T12:00:00.000Z",
    },
    {
      id: 902,
      title: "Feedback rubric template",
      type: "TEMPLATE",
      url: "https://example.com/resources/feedback-template.docx",
      description: "Consistent rubric for system design and DSA rounds.",
      updatedAt: "2025-10-18T09:45:00.000Z",
    },
    {
      id: 903,
      title: "Placement readiness radar",
      type: "CHECKLIST",
      url: "https://example.com/resources/placement-radar.xlsx",
      description: "Tracker for resume, portfolio, aptitude, communication, domain readiness.",
      updatedAt: "2025-10-22T07:30:00.000Z",
    },
  ];

  interface DashboardAccessRequest {
    id: number;
    product: string;
    status: "PENDING" | "APPROVED" | "REJECTED";
    submittedAt: string;
    decidedAt?: string | null;
    note?: string | null;
  }

const requests: DashboardAccessRequest[] = [
    {
        id: 1,
        product: "MOCK_INTERVIEWS",
        status: "PENDING",
        submittedAt: "2025-11-08T10:00:00.000Z",
    },
    {
        id: 2,
        product: "MOCK_INTERVIEWS",
        status: "PENDING",
        submittedAt: "2025-11-08T11:00:00.000Z",
    }
]


// --- Simulated API calls ---
const getInterviewers = async (): Promise<(User & MentorProfile)[]> => {
    return Promise.resolve(interviewers);
};

const getCandidates = async (): Promise<(User & StudentProfile)[]> => {
    return Promise.resolve(candidates);
};

const getAppointments = async (): Promise<Appointment[]> => {
    return Promise.resolve(appointments);
};

const getMentorAvailabilities = async (): Promise<MentorAvailability[]> => {
    return Promise.resolve(mentorAvailabilities);
};

const getEscalations = async (): Promise<MockEscalation[]> => {
    return Promise.resolve(escalations);
}

const getResources = async (): Promise<MockResource[]> => {
    return Promise.resolve(resources);
}

const getAccessRequests = async (): Promise<DashboardAccessRequest[]> => {
    return Promise.resolve(requests);
}


// --- Component ---

const INTERVIEW_SUB_SIDEBAR_ITEMS: DashboardSidebarItem[] = [
  {
    href: "#overview",
    label: "Overview",
    description: "Persona switcher & daily briefing",
    icon: <LayoutDashboard className="h-4 w-4 text-indigo-500" />,
  },
  {
    href: "#stats",
    label: "Daily pulse",
    description: "Active candidates and programme KPIs",
    icon: <BarChart3 className="h-4 w-4 text-indigo-500" />,
  },
  {
    href: "#approvals",
    label: "Access queue",
    description: "Approve or reject dashboard requests",
    icon: <ClipboardList className="h-4 w-4 text-indigo-500" />,
  },
  {
    href: "#meet-studio",
    label: "Meet studio",
    description: "Spin up Google Meet rooms for mocks",
    icon: <Video className="h-4 w-4 text-indigo-500" />,
  },
  {
    href: "#guidance",
    label: "Guidance & chat",
    description: "Share interview questions and replies",
    icon: <MessageSquare className="h-4 w-4 text-indigo-500" />,
  },
  {
    href: "#pipeline",
    label: "Candidate pipeline",
    description: "Progress, mentors, and upcoming sessions",
    icon: <Users2 className="h-4 w-4 text-indigo-500" />,
  },
  {
    href: "#sessions",
    label: "Sessions & risks",
    description: "Ledger, feedback, and escalations",
    icon: <Calendar className="h-4 w-4 text-indigo-500" />,
  },
  {
    href: "#resources",
    label: "Resource library",
    description: "Playbooks and templates from super admin",
    icon: <BookOpen className="h-4 w-4 text-indigo-500" />,
  },
];

export default function InterviewSubAdminDashboardPage() {
  const [interviewerRoster, setInterviewerRoster] = useState<(User & MentorProfile)[]>([]);
  const [candidateRoster, setCandidateRoster] = useState<(User & StudentProfile)[]>([]);
  const [sessionLedger, setSessionLedger] = useState<Appointment[]>([]);
  const [mentorAvailability, setMentorAvailability] = useState<MentorAvailability[]>([]);
  const [escalations, setEscalations] = useState<MockEscalation[]>([]);
  const [resources, setResources] = useState<MockResource[]>([]);
  const [accessRequests, setAccessRequests] = useState<DashboardAccessRequest[]>([]);

  const [selectedCandidate, setSelectedCandidate] = useState<(User & StudentProfile) | null>(null);

  useEffect(() => {
    getInterviewers().then(setInterviewerRoster);
    getCandidates().then(data => {
        setCandidateRoster(data);
        setSelectedCandidate(data[0] ?? null);
    });
    getAppointments().then(setSessionLedger);
    getMentorAvailabilities().then(setMentorAvailability);
    getEscalations().then(setEscalations);
    getResources().then(setResources);
    getAccessRequests().then(setAccessRequests);
  }, []);

  const handleRequestDecision = (requestId: number, status: "APPROVED" | "REJECTED") => {
    const decidedAt = new Date().toISOString();
    setAccessRequests((prev) => {
      const next = prev.map((request) =>
        request.id === requestId ? { ...request, status, decidedAt } : request,
      );
      return next;
    });
  };

  const relevantRequests = useMemo(
    () => accessRequests.filter((request) => request.product === "MOCK_INTERVIEWS"),
    [accessRequests],
  );

  // ... (rest of the state and useEffects will be refactored later)
  
  return (
    <div className="bg-slate-100 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 lg:flex-row lg:items-start">
        <DashboardSidebar
          title="Dashboard menu"
          subtitle="Mock interview operations"
          items={INTERVIEW_SUB_SIDEBAR_ITEMS}
          footer={
            <span className="text-slate-400">
              Coordinate with the super admin for escalations or staffing changes.
            </span>
          }
        />
        <div className="flex-1 space-y-8">
        <header
          id="overview"
          className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Switch persona
              </Link>
              <span className="rounded-full bg-indigo-100 px-3 py-1">
                Interview sub-admin dashboard
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900">
              Guide candidates, balance interviewer load, resolve blockers.
            </h1>
            <p className="text-sm text-slate-500">
              Track mentor allocations, session outcomes, and placement readiness collaborations in one place.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="h-3.5 w-3.5" />
            {new Date().toLocaleString("en-IN", {
              weekday: "long",
              day: "2-digit",
              month: "long",
            })}
          </div>
        </header>

        <Stats candidateRoster={candidateRoster} sessionLedger={sessionLedger} />
        
        <section
          id="pipeline-and-allocations"
          className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]"
        >
            <Pipeline 
                candidateRoster={candidateRoster}
                selectedCandidate={selectedCandidate}
                setSelectedCandidate={setSelectedCandidate}
            />
            <MentorAllocations 
                interviewerRoster={interviewerRoster}
            />
        </section>

        <section
          id="program-ops"
          className="grid gap-6 md:grid-cols-[1.05fr_0.95fr]"
        >
            <Approvals relevantRequests={relevantRequests} handleRequestDecision={handleRequestDecision} />
            <MeetStudio 
                activeMeet={null}
                meetCopied={false}
                creationDisabled={false}
                meetTopic=""
                setMeetTopic={() => {}}
                meetAgenda=""
                setMeetAgenda={() => {}}
                meetHostId={0}
                setMeetHostId={() => {}}
                meetStartAt=""
                setMeetStartAt={() => {}}
                interviewerRoster={interviewerRoster}
                handleCreateMeet={() => {}}
                handleCopyMeetLink={() => {}}
                handleStartMeet={() => {}}
                handleEndMeet={() => {}}
                handleResetMeet={() => {}}
            />
        </section>

        </div>
      </div>
    </div>
  );
}
