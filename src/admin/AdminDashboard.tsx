import { useEffect, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { ArrowLeft, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import type {
  ApplicationStatus,
  Database,
  Tables,
} from '../lib/database.types';
import { supabase, supabaseSetupMessage } from '../lib/supabase';
import { appPath } from '../lib/sitePaths';

type AdminTab =
  | 'applications'
  | 'events'
  | 'projects'
  | 'team_members'
  | 'site_copy'
  | 'domains'
  | 'impact_metrics'
  | 'timeline_milestones';
type ContentTab = Exclude<AdminTab, 'applications'>;
type ContentRecord =
  | Tables<'events'>
  | Tables<'projects'>
  | Tables<'team_members'>
  | Tables<'site_copy'>
  | Tables<'domains'>
  | Tables<'impact_metrics'>
  | Tables<'timeline_milestones'>;
type FormValues = Record<string, string>;
type FieldKind = 'text' | 'textarea' | 'select' | 'boolean';

interface FieldDefinition {
  name: string;
  label: string;
  kind?: FieldKind;
  options?: string[];
  required?: boolean;
}

const tabs: { id: AdminTab; label: string }[] = [
  { id: 'applications', label: 'Applications' },
  { id: 'events', label: 'Events' },
  { id: 'projects', label: 'Projects' },
  { id: 'team_members', label: 'Team' },
  { id: 'site_copy', label: 'Site copy' },
  { id: 'domains', label: 'Domains' },
  { id: 'impact_metrics', label: 'Impact metrics' },
  { id: 'timeline_milestones', label: 'Milestones' },
];

const contentTypeLabel: Record<ContentTab, string> = {
  events: 'event',
  projects: 'project',
  team_members: 'team member',
  site_copy: 'site copy field',
  domains: 'domain',
  impact_metrics: 'impact metric',
  timeline_milestones: 'milestone',
};

const contentFields: Record<ContentTab, FieldDefinition[]> = {
  events: [
    { name: 'title', label: 'Title', required: true },
    { name: 'event_date', label: 'Date', required: true },
    { name: 'status', label: 'Status', kind: 'select', options: ['upcoming', 'past'] },
    {
      name: 'category',
      label: 'Category',
      kind: 'select',
      options: ['Hackathon', 'Workshop', 'Competition', 'Community Session'],
    },
    { name: 'description', label: 'Description', kind: 'textarea', required: true },
    { name: 'venue', label: 'Venue', required: true },
    { name: 'registration_url', label: 'Registration URL' },
    {
      name: 'banner_tone',
      label: 'Banner tone',
      kind: 'select',
      options: ['blue', 'violet', 'cyan', 'indigo'],
    },
    { name: 'is_placeholder', label: 'Placeholder item', kind: 'boolean' },
    { name: 'is_published', label: 'Published', kind: 'boolean' },
    { name: 'sort_order', label: 'Display order', required: true },
  ],
  projects: [
    { name: 'code', label: 'Project code', required: true },
    { name: 'title', label: 'Title', required: true },
    { name: 'subtitle', label: 'Subtitle', required: true },
    { name: 'description', label: 'Description', kind: 'textarea', required: true },
    { name: 'domain', label: 'Domain', required: true },
    { name: 'cover_image', label: 'Cover image path or URL', required: true },
    { name: 'stack', label: 'Tech stack (comma-separated)', required: true },
    { name: 'github_url', label: 'GitHub URL' },
    { name: 'live_url', label: 'Live URL' },
    { name: 'architecture_note', label: 'Architecture note', kind: 'textarea' },
    { name: 'is_template', label: 'Template project', kind: 'boolean' },
    { name: 'is_published', label: 'Published', kind: 'boolean' },
    { name: 'sort_order', label: 'Display order', required: true },
  ],
  team_members: [
    { name: 'name', label: 'Name', required: true },
    { name: 'initials', label: 'Initials', required: true },
    { name: 'role', label: 'Role', required: true },
    { name: 'domain', label: 'Domain', required: true },
    {
      name: 'category',
      label: 'Category',
      kind: 'select',
      options: [
        'Faculty Coordinator',
        'Club Leadership',
        'Technical Leads',
        'Domain Leads',
        'Core Team',
      ],
    },
    { name: 'image_url', label: 'Image URL' },
    { name: 'linkedin_url', label: 'LinkedIn URL' },
    { name: 'github_url', label: 'GitHub URL' },
    { name: 'is_placeholder', label: 'Placeholder profile', kind: 'boolean' },
    { name: 'is_published', label: 'Published', kind: 'boolean' },
    { name: 'sort_order', label: 'Display order', required: true },
  ],
  site_copy: [
    { name: 'key', label: 'Content key', required: true },
    { name: 'section', label: 'Section', required: true },
    { name: 'label', label: 'Field label', required: true },
    { name: 'value', label: 'Content', kind: 'textarea' },
    {
      name: 'value_type',
      label: 'Content type',
      kind: 'select',
      options: ['text', 'textarea', 'url', 'email', 'number'],
    },
    { name: 'is_published', label: 'Published', kind: 'boolean' },
    { name: 'sort_order', label: 'Display order', required: true },
  ],
  domains: [
    { name: 'id', label: 'Slug', required: true },
    { name: 'code', label: 'Code', required: true },
    { name: 'name', label: 'Name', required: true },
    { name: 'short_desc', label: 'Short description', kind: 'textarea', required: true },
    { name: 'overview', label: 'Overview', kind: 'textarea', required: true },
    {
      name: 'accent',
      label: 'Accent',
      kind: 'select',
      options: ['blue', 'violet', 'cyan'],
    },
    { name: 'focus_areas', label: 'Focus areas (comma-separated)', kind: 'textarea', required: true },
    { name: 'stack', label: 'Technology stack (comma-separated)', kind: 'textarea', required: true },
    { name: 'deliverables', label: 'Deliverables', kind: 'textarea', required: true },
    { name: 'is_published', label: 'Published', kind: 'boolean' },
    { name: 'sort_order', label: 'Display order', required: true },
  ],
  impact_metrics: [
    { name: 'id', label: 'Slug', required: true },
    { name: 'label', label: 'Metric label', required: true },
    { name: 'value', label: 'Number (blank shows placeholder)', kind: 'text' },
    { name: 'suffix', label: 'Suffix' },
    { name: 'placeholder_label', label: 'Placeholder label', required: true },
    { name: 'caption', label: 'Caption', kind: 'textarea', required: true },
    { name: 'is_published', label: 'Published', kind: 'boolean' },
    { name: 'sort_order', label: 'Display order', required: true },
  ],
  timeline_milestones: [
    { name: 'id', label: 'Slug', required: true },
    { name: 'cycle', label: 'Cycle', required: true },
    { name: 'title', label: 'Title', required: true },
    { name: 'summary', label: 'Summary', kind: 'textarea', required: true },
    { name: 'tag', label: 'Tag', required: true },
    { name: 'is_placeholder', label: 'Placeholder item', kind: 'boolean' },
    { name: 'is_published', label: 'Published', kind: 'boolean' },
    { name: 'sort_order', label: 'Display order', required: true },
  ],
};

const applicationStatuses: ApplicationStatus[] = [
  'pending',
  'reviewed',
  'accepted',
  'rejected',
];

const inputClass =
  'w-full rounded-xl border border-white/15 bg-[#111411] px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400/60';

function emptyValues(tab: ContentTab): FormValues {
  return Object.fromEntries(
    contentFields[tab].map((field) => [
      field.name,
      field.kind === 'boolean'
        ? 'true'
        : field.name === 'sort_order'
          ? '0'
          : field.kind === 'select'
            ? field.options?.[0] ?? ''
            : '',
    ])
  );
}

function valuesFromRecord(tab: ContentTab, record: ContentRecord): FormValues {
  const values = emptyValues(tab);
  for (const field of contentFields[tab]) {
    const value = record[field.name as keyof ContentRecord];
    if ((field.name === 'stack' || field.name === 'focus_areas') && Array.isArray(value)) {
      values[field.name] = value.join(', ');
    } else if (typeof value === 'boolean') {
      values[field.name] = String(value);
    } else if (value !== null && value !== undefined) {
      values[field.name] = String(value);
    }
  }
  return values;
}

function contentTitle(record: ContentRecord): string {
  if ('title' in record) return record.title;
  if ('label' in record) return record.label;
  return record.name;
}

function contentIdentity(record: ContentRecord): string {
  return 'key' in record ? record.key : record.id;
}

function visibleError(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback;
}

export function AdminDashboard() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('applications');
  const [applications, setApplications] = useState<Tables<'membership_applications'>[]>([]);
  const [content, setContent] = useState<ContentRecord[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<FormValues>({});
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    const client = supabase;
    let active = true;

    void client.auth.getSession()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setErrorMessage(`Unable to restore the admin session: ${error.message}`);
        setSession(data.session);
        setAuthLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setErrorMessage(`Unable to restore the admin session: ${visibleError(error, 'Unknown error')}`);
        setAuthLoading(false);
      });

    const { data } = client.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsAdmin(false);
      setErrorMessage('');
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase || !session) {
      setIsAdmin(false);
      return;
    }
    const client = supabase;
    let active = true;

    const verifyAdmin = async () => {
      const { data, error } = await client
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .maybeSingle();

      if (!active) return;
      if (error) {
        setErrorMessage(`Unable to verify admin access: ${error.message}`);
        setIsAdmin(false);
        return;
      }
      setIsAdmin(data?.role === 'admin');
    };

    void verifyAdmin().catch((error: unknown) => {
      if (!active) return;
      setErrorMessage(`Unable to verify admin access: ${visibleError(error, 'Unknown error')}`);
      setIsAdmin(false);
    });

    return () => {
      active = false;
    };
  }, [session]);

  useEffect(() => {
    if (!supabase || !isAdmin) return;
    const client = supabase;
    let active = true;
    setErrorMessage('');
    setNotice('');
    setEditingId(null);

    const loadTab = async () => {
      try {
        if (activeTab === 'applications') {
          const { data, error } = await client
            .from('membership_applications')
            .select('*')
            .order('created_at', { ascending: false });
          if (error) throw error;
          if (active) setApplications(data ?? []);
          return;
        }

        if (activeTab === 'events') {
          const { data, error } = await client.from('events').select('*').order('sort_order');
          if (error) throw error;
          if (active) setContent(data ?? []);
        } else if (activeTab === 'projects') {
          const { data, error } = await client.from('projects').select('*').order('sort_order');
          if (error) throw error;
          if (active) setContent(data ?? []);
        } else if (activeTab === 'team_members') {
          const { data, error } = await client.from('team_members').select('*').order('sort_order');
          if (error) throw error;
          if (active) setContent(data ?? []);
        } else if (activeTab === 'site_copy') {
          const { data, error } = await client.from('site_copy').select('*').order('sort_order');
          if (error) throw error;
          if (active) setContent(data ?? []);
        } else if (activeTab === 'domains') {
          const { data, error } = await client.from('domains').select('*').order('sort_order');
          if (error) throw error;
          if (active) setContent(data ?? []);
        } else if (activeTab === 'impact_metrics') {
          const { data, error } = await client.from('impact_metrics').select('*').order('sort_order');
          if (error) throw error;
          if (active) setContent(data ?? []);
        } else {
          const { data, error } = await client
            .from('timeline_milestones')
            .select('*')
            .order('sort_order');
          if (error) throw error;
          if (active) setContent(data ?? []);
        }
      } catch (error) {
        if (active) {
          setApplications([]);
          setContent([]);
          setErrorMessage(`Unable to load ${activeTab}: ${visibleError(error, 'Unknown error')}`);
        }
      }
    };

    void loadTab();
    return () => {
      active = false;
    };
  }, [activeTab, isAdmin]);

  const handleSignIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    if (!supabase) {
      setErrorMessage(supabaseSetupMessage);
      return;
    }
    const client = supabase;
    setIsSaving(true);
    try {
      const { error } = await client.auth.signInWithPassword({ email, password });
      if (error) setErrorMessage(`Sign-in failed: ${error.message}`);
    } catch (error) {
      setErrorMessage(`Sign-in failed: ${visibleError(error, 'Unknown error')}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setErrorMessage(`Unable to sign out: ${error.message}`);
    } catch (error) {
      setErrorMessage(`Unable to sign out: ${visibleError(error, 'Unknown error')}`);
    }
  };

  const changeApplicationStatus = async (id: string, status: ApplicationStatus) => {
    if (!supabase) return;
    try {
      const { error } = await supabase
        .from('membership_applications')
        .update({ status })
        .eq('id', id);
      if (error) {
        setErrorMessage(`Unable to update application: ${error.message}`);
        return;
      }
      setApplications((current) =>
        current.map((application) =>
          application.id === id ? { ...application, status } : application
        )
      );
    } catch (error) {
      setErrorMessage(`Unable to update application: ${visibleError(error, 'Unknown error')}`);
    }
  };

  const saveContent = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || activeTab === 'applications') return;
    const client = supabase;
    const sortOrder = Number(formValues.sort_order);
    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      setErrorMessage('Display order must be a non-negative whole number.');
      return;
    }
    const common = {
      is_published: formValues.is_published === 'true',
      sort_order: sortOrder,
    };
    setIsSaving(true);
    setErrorMessage('');

    try {
      let error: { message: string } | null = null;
      if (activeTab === 'events') {
        const payload: Database['public']['Tables']['events']['Insert'] = {
          ...common,
          title: formValues.title.trim(),
          event_date: formValues.event_date.trim(),
          status: formValues.status as Tables<'events'>['status'],
          category: formValues.category as Tables<'events'>['category'],
          description: formValues.description.trim(),
          venue: formValues.venue.trim(),
          registration_url: formValues.registration_url.trim() || null,
          is_placeholder: formValues.is_placeholder === 'true',
          banner_tone: formValues.banner_tone as Tables<'events'>['banner_tone'],
        };
        if (editingId) {
          const result = await client.from('events').update(payload).eq('id', editingId);
          error = result.error;
        } else {
          const result = await client.from('events').insert(payload);
          error = result.error;
        }
      } else if (activeTab === 'projects') {
        const payload: Database['public']['Tables']['projects']['Insert'] = {
          ...common,
          code: formValues.code.trim(),
          title: formValues.title.trim(),
          subtitle: formValues.subtitle.trim(),
          description: formValues.description.trim(),
          domain: formValues.domain.trim(),
          cover_image: formValues.cover_image.trim(),
          stack: formValues.stack.split(',').map((item) => item.trim()).filter(Boolean),
          github_url: formValues.github_url.trim() || null,
          live_url: formValues.live_url.trim() || null,
          architecture_note: formValues.architecture_note.trim(),
          is_template: formValues.is_template === 'true',
        };
        if (editingId) {
          const result = await client.from('projects').update(payload).eq('id', editingId);
          error = result.error;
        } else {
          const result = await client.from('projects').insert(payload);
          error = result.error;
        }
      } else if (activeTab === 'team_members') {
        const payload: Database['public']['Tables']['team_members']['Insert'] = {
          ...common,
          name: formValues.name.trim(),
          initials: formValues.initials.trim(),
          role: formValues.role.trim(),
          domain: formValues.domain.trim(),
          category: formValues.category as Tables<'team_members'>['category'],
          image_url: formValues.image_url.trim() || null,
          linkedin_url: formValues.linkedin_url.trim() || null,
          github_url: formValues.github_url.trim() || null,
          is_placeholder: formValues.is_placeholder === 'true',
        };
        if (editingId) {
          const result = await client.from('team_members').update(payload).eq('id', editingId);
          error = result.error;
        } else {
          const result = await client.from('team_members').insert(payload);
          error = result.error;
        }
      } else if (activeTab === 'site_copy') {
        const key = formValues.key.trim();
        if (!/^[a-z0-9._-]+$/.test(key)) {
          setErrorMessage('Content keys may use lowercase letters, numbers, dots, underscores, and hyphens.');
          return;
        }
        const payload: Database['public']['Tables']['site_copy']['Insert'] = {
          key,
          section: formValues.section.trim(),
          label: formValues.label.trim(),
          value: formValues.value.trim(),
          value_type: formValues.value_type as Tables<'site_copy'>['value_type'],
          ...common,
        };
        if (editingId) {
          const result = await client.from('site_copy').update(payload).eq('key', editingId);
          error = result.error;
        } else {
          const result = await client.from('site_copy').insert(payload);
          error = result.error;
        }
      } else if (activeTab === 'domains') {
        const id = formValues.id.trim();
        if (!/^[a-z0-9-]+$/.test(id)) {
          setErrorMessage('Domain slugs may use lowercase letters, numbers, and hyphens.');
          return;
        }
        const payload: Database['public']['Tables']['domains']['Insert'] = {
          id,
          code: formValues.code.trim(),
          name: formValues.name.trim(),
          short_desc: formValues.short_desc.trim(),
          overview: formValues.overview.trim(),
          accent: formValues.accent as Tables<'domains'>['accent'],
          focus_areas: formValues.focus_areas.split(',').map((item) => item.trim()).filter(Boolean),
          stack: formValues.stack.split(',').map((item) => item.trim()).filter(Boolean),
          deliverables: formValues.deliverables.trim(),
          ...common,
        };
        if (editingId) {
          const result = await client.from('domains').update(payload).eq('id', editingId);
          error = result.error;
        } else {
          const result = await client.from('domains').insert(payload);
          error = result.error;
        }
      } else if (activeTab === 'impact_metrics') {
        const rawValue = formValues.value.trim();
        const value = rawValue === '' ? null : Number(rawValue);
        if (value !== null && (!Number.isInteger(value) || value < 0)) {
          setErrorMessage('Metric values must be non-negative whole numbers, or blank for a placeholder.');
          return;
        }
        const payload: Database['public']['Tables']['impact_metrics']['Insert'] = {
          id: formValues.id.trim(),
          label: formValues.label.trim(),
          value,
          suffix: formValues.suffix.trim(),
          placeholder_label: formValues.placeholder_label.trim(),
          caption: formValues.caption.trim(),
          ...common,
        };
        if (editingId) {
          const result = await client.from('impact_metrics').update(payload).eq('id', editingId);
          error = result.error;
        } else {
          const result = await client.from('impact_metrics').insert(payload);
          error = result.error;
        }
      } else {
        const payload: Database['public']['Tables']['timeline_milestones']['Insert'] = {
          id: formValues.id.trim(),
          cycle: formValues.cycle.trim(),
          title: formValues.title.trim(),
          summary: formValues.summary.trim(),
          tag: formValues.tag.trim(),
          is_placeholder: formValues.is_placeholder === 'true',
          ...common,
        };
        if (editingId) {
          const result = await client
            .from('timeline_milestones')
            .update(payload)
            .eq('id', editingId);
          error = result.error;
        } else {
          const result = await client.from('timeline_milestones').insert(payload);
          error = result.error;
        }
      }

      if (error) {
        setErrorMessage(`Unable to save ${activeTab}: ${error.message}`);
        return;
      }
      setNotice(`${editingId ? 'Changes saved' : 'Item created'} successfully.`);
      setEditingId(null);
      setFormValues({});
      await reloadContent(client, activeTab, setContent, setErrorMessage);
    } catch (error) {
      setErrorMessage(`Unable to save ${activeTab}: ${visibleError(error, 'Unknown error')}`);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteContent = async (record: ContentRecord) => {
    if (!supabase || activeTab === 'applications') return;
    if (!window.confirm(`Delete "${contentTitle(record)}"? This cannot be undone.`)) return;
    const client = supabase;
    const table = activeTab;
    try {
      const { error } =
        table === 'site_copy'
          ? await client.from('site_copy').delete().eq('key', contentIdentity(record))
          : await client.from(table).delete().eq('id', contentIdentity(record));
      if (error) {
        setErrorMessage(`Unable to delete ${table} item: ${error.message}`);
        return;
      }
      setContent((current) =>
        current.filter((item) => contentIdentity(item) !== contentIdentity(record))
      );
      setNotice('Item deleted.');
    } catch (error) {
      setErrorMessage(`Unable to delete ${table} item: ${visibleError(error, 'Unknown error')}`);
    }
  };

  const editContent = (tab: ContentTab, record: ContentRecord) => {
    setActiveTab(tab);
    setEditingId(contentIdentity(record));
    setFormValues(valuesFromRecord(tab, record));
  };

  if (!supabase) {
    return <AdminMessage title="Supabase setup required" message={supabaseSetupMessage} />;
  }

  if (authLoading) {
    return <AdminMessage title="Loading admin" message="Checking the current Supabase session…" />;
  }

  if (!session) {
    return (
      <AdminShell>
        <form onSubmit={handleSignIn} className="mx-auto w-full max-w-md space-y-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
              TECHFORGE / ADMIN
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-white">Sign in</h1>
            <p className="mt-2 text-sm text-slate-400">
              Admin accounts are provisioned in the Supabase dashboard.
            </p>
          </div>
          {errorMessage && <ErrorBanner message={errorMessage} />}
          <label className="block space-y-1.5 text-sm text-slate-300">
            Email
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block space-y-1.5 text-sm text-slate-300">
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={inputClass}
            />
          </label>
          <button type="submit" disabled={isSaving} className={primaryButtonClass}>
            {isSaving ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </AdminShell>
    );
  }

  if (!isAdmin) {
    return (
      <AdminShell>
        <div className="mx-auto max-w-xl space-y-4 text-center">
          <h1 className="font-display text-3xl font-semibold text-white">Admin access required</h1>
          <p className="text-sm leading-relaxed text-slate-300">
            This account is not assigned the admin role. Add it to <code>public.user_roles</code> from the Supabase SQL Editor.
          </p>
          {errorMessage && <ErrorBanner message={errorMessage} />}
          <button type="button" onClick={handleSignOut} className={secondaryButtonClass}>
            Sign out
          </button>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">TECHFORGE / ADMIN</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-white">Control room</h1>
          <p className="mt-1 text-sm text-slate-400">{session.user.email}</p>
        </div>
        <div className="flex gap-2">
          <a href={appPath('/')} className={secondaryButtonClass}>
            <ArrowLeft className="h-4 w-4" />
            Public site
          </a>
          <button type="button" onClick={handleSignOut} className={secondaryButtonClass}>
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              setEditingId(null);
              setFormValues({});
            }}
            className={
              activeTab === tab.id
                ? 'rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-sm text-emerald-100'
                : 'rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5'
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {errorMessage && <ErrorBanner message={errorMessage} />}
      {notice && (
        <p role="status" className="mt-4 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
          {notice}
        </p>
      )}

      {activeTab === 'applications' ? (
        <section className="mt-6 space-y-3">
          {applications.length === 0 ? (
            <p className="text-sm text-slate-400">No membership applications yet.</p>
          ) : (
            applications.map((application) => (
              <article key={application.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-white">{application.full_name}</h2>
                    <p className="mt-1 text-sm text-slate-300">{application.email}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {application.branch_year} · {application.domain} ·{' '}
                      {new Date(application.created_at).toLocaleString()}
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-400">
                    Status
                    <select
                      value={application.status}
                      onChange={(event) =>
                        void changeApplicationStatus(
                          application.id,
                          event.target.value as ApplicationStatus
                        )
                      }
                      className={inputClass}
                    >
                      {applicationStatuses.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </article>
            ))
          )}
        </section>
      ) : (
        <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.8fr)]">
          <section className="space-y-3">
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormValues(emptyValues(activeTab));
              }}
              className={primaryButtonClass}
            >
              <Plus className="h-4 w-4" />
              New {contentTypeLabel[activeTab]}
            </button>
            {content.map((record) => (
              <article key={contentIdentity(record)} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="min-w-0">
                  <h2 className="truncate font-medium text-white">{contentTitle(record)}</h2>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    {'is_published' in record && record.is_published ? 'PUBLISHED' : 'DRAFT'}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => editContent(activeTab, record)}
                    className={secondaryButtonClass}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${contentTitle(record)}`}
                    onClick={() => void deleteContent(record)}
                    className="inline-flex items-center justify-center rounded-full border border-red-400/25 p-2 text-red-200 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
            {content.length === 0 && !errorMessage && (
              <p className="text-sm text-slate-400">No records yet. Add one or run the provided seed file.</p>
            )}
          </section>

          <form onSubmit={saveContent} className="h-fit space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-white">
                {editingId ? 'Edit record' : 'New record'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setFormValues(emptyValues(activeTab));
                  }}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Cancel edit
                </button>
              )}
            </div>
            {contentFields[activeTab as ContentTab].map((field) => (
              <label key={field.name} className="block space-y-1.5 text-xs text-slate-300">
                {field.label}
                {field.kind === 'textarea' ? (
                  <textarea
                    required={field.required}
                    value={formValues[field.name] ?? ''}
                    onChange={(event) =>
                      setFormValues((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                    rows={3}
                    className={inputClass}
                  />
                ) : field.kind === 'select' || field.kind === 'boolean' ? (
                  <select
                    required={field.required}
                    value={formValues[field.name] ?? ''}
                    onChange={(event) =>
                      setFormValues((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                    className={inputClass}
                  >
                    {field.kind === 'boolean'
                      ? ['true', 'false'].map((value) => (
                          <option key={value} value={value}>{value === 'true' ? 'Yes' : 'No'}</option>
                        ))
                      : field.options?.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                  </select>
                ) : (
                  <input
                    required={field.required}
                    type={
                      field.name === 'sort_order' || (activeTab === 'impact_metrics' && field.name === 'value')
                        ? 'number'
                        : field.name.endsWith('_url')
                          ? 'url'
                          : 'text'
                    }
                    min={field.name === 'sort_order' || (activeTab === 'impact_metrics' && field.name === 'value') ? 0 : undefined}
                    step={field.name === 'sort_order' || (activeTab === 'impact_metrics' && field.name === 'value') ? 1 : undefined}
                    disabled={Boolean(editingId) && activeTab === 'site_copy' && field.name === 'key'}
                    readOnly={Boolean(editingId) && activeTab !== 'site_copy' && field.name === 'id'}
                    value={formValues[field.name] ?? ''}
                    onChange={(event) =>
                      setFormValues((current) => ({ ...current, [field.name]: event.target.value }))
                    }
                    className={inputClass}
                  />
                )}
              </label>
            ))}
            <button type="submit" disabled={isSaving} className={primaryButtonClass}>
              <Save className="h-4 w-4" />
              {isSaving ? 'Saving…' : 'Save'}
            </button>
          </form>
        </div>
      )}
    </AdminShell>
  );
}

async function reloadContent(
  client: NonNullable<typeof supabase>,
  tab: ContentTab,
  setContent: (records: ContentRecord[]) => void,
  setErrorMessage: (message: string) => void
) {
  if (tab === 'events') {
    const { data, error } = await client.from('events').select('*').order('sort_order');
    if (error) setErrorMessage(`Unable to refresh events: ${error.message}`);
    else setContent(data ?? []);
  } else if (tab === 'projects') {
    const { data, error } = await client.from('projects').select('*').order('sort_order');
    if (error) setErrorMessage(`Unable to refresh projects: ${error.message}`);
    else setContent(data ?? []);
  } else if (tab === 'team_members') {
    const { data, error } = await client.from('team_members').select('*').order('sort_order');
    if (error) setErrorMessage(`Unable to refresh team members: ${error.message}`);
    else setContent(data ?? []);
  } else if (tab === 'site_copy') {
    const { data, error } = await client.from('site_copy').select('*').order('sort_order');
    if (error) setErrorMessage(`Unable to refresh site copy: ${error.message}`);
    else setContent(data ?? []);
  } else if (tab === 'domains') {
    const { data, error } = await client.from('domains').select('*').order('sort_order');
    if (error) setErrorMessage(`Unable to refresh domains: ${error.message}`);
    else setContent(data ?? []);
  } else if (tab === 'impact_metrics') {
    const { data, error } = await client.from('impact_metrics').select('*').order('sort_order');
    if (error) setErrorMessage(`Unable to refresh impact metrics: ${error.message}`);
    else setContent(data ?? []);
  } else {
    const { data, error } = await client
      .from('timeline_milestones')
      .select('*')
      .order('sort_order');
    if (error) setErrorMessage(`Unable to refresh milestones: ${error.message}`);
    else setContent(data ?? []);
  }
}

const primaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-600 disabled:cursor-wait disabled:opacity-60';

const secondaryButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition-colors hover:bg-white/[0.06]';

function ErrorBanner({ message }: { message: string }) {
  return (
    <p role="alert" className="mt-4 rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">
      {message}
    </p>
  );
}

function AdminMessage({ title, message }: { title: string; message: string }) {
  return (
    <AdminShell>
      <div className="mx-auto max-w-xl text-center">
        <h1 className="font-display text-3xl font-semibold text-white">{title}</h1>
        <p role="alert" className="mt-4 rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
          {message}
        </p>
      </div>
    </AdminShell>
  );
}

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#090b09] px-4 py-10 text-[#f4f6fb] sm:px-8">
      <div className="mx-auto max-w-7xl">{children}</div>
    </main>
  );
}
