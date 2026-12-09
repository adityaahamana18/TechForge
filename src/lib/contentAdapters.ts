import type { ClubEvent, ProjectItem, TeamMember } from '../data/clubData';
import type { Tables } from './database.types';

export function toClubEvent(record: Tables<'events'>): ClubEvent {
  return {
    id: record.id,
    title: record.title,
    date: record.event_date,
    status: record.status,
    category: record.category,
    description: record.description,
    venue: record.venue,
    registrationUrl: record.registration_url,
    isPlaceholder: record.is_placeholder,
    bannerTone: record.banner_tone,
  };
}

export function toProjectItem(record: Tables<'projects'>): ProjectItem {
  return {
    id: record.id,
    code: record.code,
    title: record.title,
    subtitle: record.subtitle,
    description: record.description,
    domain: record.domain,
    coverImage: record.cover_image,
    stack: record.stack,
    githubUrl: record.github_url,
    liveUrl: record.live_url,
    architectureNote: record.architecture_note,
    isTemplate: record.is_template,
  };
}

export function toTeamMember(record: Tables<'team_members'>): TeamMember {
  return {
    id: record.id,
    name: record.name,
    initials: record.initials,
    role: record.role,
    domain: record.domain,
    category: record.category,
    imageUrl: record.image_url ?? '',
    linkedinUrl: record.linkedin_url,
    githubUrl: record.github_url,
    isPlaceholder: record.is_placeholder,
  };
}
