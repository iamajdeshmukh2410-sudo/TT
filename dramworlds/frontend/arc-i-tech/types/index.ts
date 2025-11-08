export type Role = "SUPER_ADMIN" | "SUB_ADMIN" | "DEVELOPER" | "CUSTOMER";

export interface ApiResponse<T> {
  success: boolean;
  message?: string | null;
  data: T;
  timestamp?: string;
}

export interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  role: Role;
    active: boolean;
}

export interface AuthResponsePayload {
  token: string;
  expiresInMs: number;
  user: UserProfile;
}

export type ProjectStatus =
  | "PLANNING"
  | "DISCOVERY"
  | "IN_DEVELOPMENT"
  | "TESTING"
  | "DEPLOYED"
  | "ON_HOLD";

export interface Project {
  id: number;
  name: string;
  summary: string;
  details: string | null;
  status: ProjectStatus;
  progressPercentage: number;
  startDate: string | null;
  targetDate: string | null;
  highlighted: boolean;
  clientId: number | null;
  clientName: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceOffering {
  id: number;
  name: string;
  shortDescription: string;
  detailedDescription: string | null;
  category: string;
  icon: string | null;
  startingPrice: number | null;
  featured: boolean;
}

export type InquiryStatus =
  | "NEW"
  | "IN_DISCUSSION"
  | "QUOTED"
  | "WON"
  | "LOST"
  | "CLOSED";

export interface Inquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string;
  status: InquiryStatus;
  assignedTo: string | null;
  source: string | null;
  createdAt: string;
}

export interface ChatMessage {
  id: number;
  senderRole: Role;
  senderName: string;
  message: string;
  sentAt: string;
}

export interface ServiceFormPayload {
  name: string;
  shortDescription: string;
  detailedDescription?: string | null;
  category: string;
  icon?: string | null;
  startingPrice?: number | null;
  featured: boolean;
}

export interface ProjectAssignment {
  id: number;
  projectId?: number;
  memberId: number;
  memberName: string;
  memberEmail: string;
  assignmentRole: Role;
  assignedAt: string;
}

export interface AdminDiscussion {
  id: number;
  context: "PROJECT" | "SERVICE" | "OPERATIONS";
  projectId: number | null;
  projectName: string | null;
  serviceCategory: string | null;
  subject: string;
  message: string;
  progressRatio: number | null;
  senderId: number;
  senderName: string;
  senderRole: string;
  createdAt: string;
}

export type TaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "BLOCKED"
  | "REVIEW"
  | "DONE";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type TimelineEventType =
  | "DISCOVERY"
  | "PLANNING"
  | "DEVELOPMENT"
  | "QA"
  | "DEPLOYMENT"
  | "SUPPORT"
  | "NOTE";

export type NotificationType =
  | "PROJECT_ASSIGNMENT"
  | "TASK_ASSIGNED"
  | "TASK_UPDATED"
  | "INQUIRY_SUBMITTED"
  | "PROJECT_NOTE"
  | "PROJECT_COMPLETED"
  | "CUSTOM";

export interface StaffSummary {
  id: number;
  fullName: string;
  email: string;
  role: Role;
}

export interface ProjectTask {
  id: number;
  projectId: number;
  projectName: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  assignee: StaffSummary | null;
  updatedAt: string;
}

export interface TaskBoard {
  todo: ProjectTask[];
  inProgress: ProjectTask[];
  review: ProjectTask[];
  blocked: ProjectTask[];
  done: ProjectTask[];
}

export interface ProjectTimelineEvent {
  id: number;
  eventType: TimelineEventType;
  title: string;
  description: string;
  occurredAt: string;
  actor: StaffSummary | null;
}

export interface NotificationItem {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  projectId: number | null;
  taskId: number | null;
}

export interface NotificationFeed {
  notifications: NotificationItem[];
  unreadCount: number;
}

export interface DeveloperProjectSummary {
  project: Project;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  blockedTasks: number;
  todoTasks: number;
  upcomingTasks: ProjectTask[];
  computedProgressPercentage: number;
  contributors: StaffSummary[];
}

export interface DeveloperWorkspace {
  taskBoard: TaskBoard;
  recentEvents: ProjectTimelineEvent[];
  assignedProjects: Project[];
  projectSummaries: DeveloperProjectSummary[];
  recentInquiries: Inquiry[];
  notifications: NotificationItem[];
  unreadNotifications: number;
}

// New types based on the database schema

export interface User {
  user_id: number;
  email: string;
  full_name: string;
  created_at: string;
  last_login: string | null;
  is_active: boolean;
}

export interface StudentProfile {
  student_profile_id: number;
  user_id: number;
  student_identifier: string | null;
  education_level: string | null;
  interests: any | null; // JSONB
}

export interface ClientProfile {
  client_profile_id: number;
  user_id: number;
  client_id: number;
  job_title: string | null;
  phone_number: string | null;
}

export interface MentorProfile {
  mentor_profile_id: number;
  user_id: number;
  bio: string | null;
  expertise_tags: any | null; // JSONB
  linkedin_url: string | null;
}

export interface Role {
  role_id: number;
  role_name: string;
}

export interface Permission {
  permission_id: number;
  permission_name: string;
}

export interface UserRole {
  user_id: number;
  role_id: number;
}

export interface RolePermission {
  role_id: number;
  permission_id: number;
}

export interface ServiceCategory {
  category_id: number;
  name: string;
  description: string | null;
  parent_category_id: number | null;
}

export type ServiceType = 'PROJECT' | 'COURSE' | 'MENTORSHIP' | 'ASSESSMENT' | 'INTERNSHIP';

export interface Service {
  service_id: number;
  name: string;
  description: string | null;
  service_type: ServiceType;
  base_price: number;
  is_public: boolean;
  display_attributes: any | null; // JSONB
  created_at: string;
}

export interface ServiceCategoryMap {
  service_id: number;
  category_id: number;
}

export interface Client {
  client_id: number;
  client_name: string;
  website: string | null;
  address: string | null;
  primary_contact_user_id: number | null;
}

export type ProjectStatusV2 = 'Planning' | 'Active' | 'On_Hold' | 'Completed';

export interface ProjectV2 {
  project_id: number;
  client_id: number;
  name: string;
  description: string | null;
  status: ProjectStatusV2;
  start_date: string | null;
  end_date: string | null;
  repo_link: string | null;
  project_manager_user_id: number | null;
}

export interface ProjectUser {
  project_user_id: number;
  project_id: number;
  user_id: number;
  project_role: string;
}

export type MilestoneStatus = 'Pending' | 'In_Progress' | 'Completed';

export interface Milestone {
  milestone_id: number;
  project_id: number;
  title: string;
  description: string | null;
  due_date: string | null;
  status: MilestoneStatus;
}

export type TaskStatusV2 = 'Todo' | 'In_Progress' | 'In_Review' | 'Done';
export type TaskPriorityV2 = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Task {
  task_id: number;
  project_id: number;
  milestone_id: number | null;
  parent_task_id: number | null;
  title: string;
  description: string | null;
  assignee_user_id: number | null;
  status: TaskStatusV2;
  start_date: string | null;
  due_date: string | null;
  priority: TaskPriorityV2;
}

export type DependencyType = 'FINISH_TO_START' | 'START_TO_START' | 'FINISH_TO_FINISH';

export interface TaskDependency {
  dependency_id: number;
  predecessor_task_id: number;
  successor_task_id: number;
  dependency_type: DependencyType;
}

export interface PortfolioItem {
  portfolio_item_id: number;
  project_id: number | null;
  title: string;
  description: string;
  hero_image_url: string | null;
  technologies_used: any | null; // JSONB
  is_featured: boolean;
  public_url: string | null;
  date_completed: string | null;
}

export interface Course {
  course_id: number;
  service_id: number;
  title: string;
  description: string | null;
}

export interface CourseModule {
  module_id: number;
  course_id: number;
  title: string;
  order_index: number;
}

export interface CourseLesson {
  lesson_id: number;
  module_id: number;
  title: string;
  content: string | null;
  video_url: string | null;
  order_index: number;
}

export interface CourseSection {
  section_id: number;
  course_id: number;
  tutor_user_id: number;
  schedule_info: string | null;
  max_students: number | null;
  start_date: string;
  end_date: string;
}

export interface CourseEnrollment {
  enrollment_id: number;
  user_id: number;
  course_id: number;
  section_id: number | null;
  enrollment_date: string;
  progress: any | null; // JSONB
  grade: string | null;
}

export type AvailabilityStatus = 'OPEN' | 'BOOKED' | 'PARTIALLY_BOOKED';

export interface MentorAvailability {
  availability_id: number;
  mentor_user_id: number;
  start_time: string;
  end_time: string;
  status: AvailabilityStatus;
}

export type AppointmentStatus = 'Scheduled' | 'Completed' | 'Cancelled';

export interface Appointment {
  appointment_id: number;
  service_id: number;
  mentor_user_id: number;
  start_time: string;
  end_time: string;
  status: AppointmentStatus;
  meeting_link: string | null;
  notes: string | null;
}

export interface AppointmentAttendee {
  appointment_id: number;
  user_id: number;
}

export interface Quiz {
  quiz_id: number;
  service_id: number;
  title: string;
  time_limit_minutes: number | null;
}

export type QuestionType = 'SINGLE_CHOICE' | 'MULTIPLE_CHOICE' | 'FREE_TEXT';

export interface Question {
  question_id: number;
  question_text: string;
  question_type: QuestionType;
  topic: string | null;
}

export interface QuizQuestion {
  quiz_id: number;
  question_id: number;
  order_index: number;
}

export interface AnswerOption {
  answer_option_id: number;
  question_id: number;
  answer_text: string;
  is_correct: boolean;
}

export interface QuizAttempt {
  attempt_id: number;
  quiz_id: number;
  user_id: number;
  start_time: string;
  end_time: string | null;
  final_score: number | null;
}

export interface UserAnswer {
  user_answer_id: number;
  attempt_id: number;
  question_id: number;
  answer_option_id: number | null;
  free_text_answer: string | null;
  is_correct: boolean | null;
}

export interface InternshipProgram {
  program_id: number;
  service_id: number;
  title: string;
  description: string;
  application_start_date: string;
  application_end_date: string;
  program_start_date: string;
  program_end_date: string;
}

export type ApplicationStatus = 'Pending' | 'Under_Review' | 'Approved' | 'Rejected';

export interface InternApplication {
  application_id: number;
  program_id: number;
  user_id: number;
  status: ApplicationStatus;
  application_data: any | null; // JSONB
  submitted_at: string;
}

export interface InternAssignment {
  assignment_id: number;
  user_id: number;
  task_id: number;
  assigned_by_user_id: number;
}

export interface InternJournal {
  journal_id: number;
  user_id: number;
  program_id: number;
  entry_date: string;
  entry_text: string;
  feedback_text: string | null;
  feedback_by_user_id: number | null;
}

export type OrderStatus = 'Pending_Payment' | 'Active' | 'Completed' | 'Cancelled';

export interface ServiceOrder {
  order_id: number;
  user_id: number;
  service_id: number;
  order_status: OrderStatus;
  price_at_purchase: number;
  created_at: string;
  instance_type: string;
  instance_id: number;
}

export type InquiryStatusV2 = 'New' | 'Read' | 'Archived' | 'Converted_To_Lead';

export interface InquiryV2 {
  inquiry_id: number;
  full_name: string;
  email: string;
  phone: string | null;
  message: string;
  status: InquiryStatusV2;
  created_at: string;
}

export type LeadStatus = 'New' | 'Contacted' | 'Proposal_Sent' | 'Won' | 'Lost';

export interface Lead {
  lead_id: number;
  inquiry_id: number | null;
  lead_name: string;
  email: string;
  status: LeadStatus;
  assigned_to_user_id: number;
  notes: string | null;
}
