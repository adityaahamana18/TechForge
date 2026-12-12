export type ApplicationStatus = 'pending' | 'reviewed' | 'accepted' | 'rejected';
export type EventStatus = 'upcoming' | 'past';
export type EventCategory = 'Hackathon' | 'Workshop' | 'Competition' | 'Community Session';
export type EventBannerTone = 'blue' | 'violet' | 'cyan' | 'indigo';
export type DomainAccent = 'blue' | 'violet' | 'cyan';
export type SiteCopyValueType = 'text' | 'textarea' | 'url' | 'email' | 'number';
export type TeamCategory =
  | 'Faculty Coordinator'
  | 'Club Leadership'
  | 'Technical Leads'
  | 'Domain Leads'
  | 'Core Team';

type Table<Row, Insert, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

type MembershipApplication = {
  id: string;
  full_name: string;
  email: string;
  branch_year: string;
  domain: string;
  roll_number: string | null;
  status: ApplicationStatus;
  created_at: string;
  updated_at: string;
}

type EventRecord = {
  id: string;
  title: string;
  event_date: string;
  status: EventStatus;
  category: EventCategory;
  description: string;
  venue: string;
  registration_url: string | null;
  is_placeholder: boolean;
  banner_tone: EventBannerTone;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

type ProjectRecord = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  domain: string;
  cover_image: string;
  stack: string[];
  github_url: string | null;
  live_url: string | null;
  architecture_note: string;
  is_template: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

type TeamMemberRecord = {
  id: string;
  name: string;
  initials: string;
  role: string;
  domain: string;
  category: TeamCategory;
  image_url: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  is_placeholder: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

type UserRole = {
  user_id: string;
  role: 'admin';
  created_at: string;
}

type SiteCopyRecord = {
  key: string;
  section: string;
  label: string;
  value: string;
  value_type: SiteCopyValueType;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

type DomainRecord = {
  id: string;
  code: string;
  name: string;
  short_desc: string;
  overview: string;
  accent: DomainAccent;
  focus_areas: string[];
  stack: string[];
  deliverables: string;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

type ImpactMetricRecord = {
  id: string;
  label: string;
  value: number | null;
  suffix: string;
  placeholder_label: string;
  caption: string;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

type TimelineMilestoneRecord = {
  id: string;
  cycle: string;
  title: string;
  summary: string;
  tag: string;
  is_placeholder: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      site_copy: Table<
        SiteCopyRecord,
        Omit<SiteCopyRecord, 'created_at' | 'updated_at'>
      >;
      domains: Table<
        DomainRecord,
        Omit<DomainRecord, 'created_at' | 'updated_at'>
      >;
      impact_metrics: Table<
        ImpactMetricRecord,
        Omit<ImpactMetricRecord, 'created_at' | 'updated_at'>
      >;
      timeline_milestones: Table<
        TimelineMilestoneRecord,
        Omit<TimelineMilestoneRecord, 'created_at' | 'updated_at'>
      >;
      membership_applications: Table<
        MembershipApplication,
        Pick<MembershipApplication, 'full_name' | 'email' | 'branch_year' | 'domain'> &
          Partial<Pick<MembershipApplication, 'status' | 'roll_number'>>
      >;
      events: Table<
        EventRecord,
        Omit<EventRecord, 'id' | 'created_at' | 'updated_at'>
      >;
      projects: Table<
        ProjectRecord,
        Omit<ProjectRecord, 'id' | 'created_at' | 'updated_at'>
      >;
      team_members: Table<
        TeamMemberRecord,
        Omit<TeamMemberRecord, 'id' | 'created_at' | 'updated_at'>
      >;
      user_roles: Table<UserRole, Pick<UserRole, 'user_id' | 'role'>>;
    };
    Views: { [_ in never]: never };
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
