export const PROFESSIONS = ['actor','director','producer','writer','musician','comedian','politician','influencer','other'];
export const INCIDENT_TYPES = [
  { value: 'movie_scene', label: 'Movie Scene / Dialogue' },
  { value: 'public_statement', label: 'Public Statement' },
  { value: 'social_media_post', label: 'Social Media Post' },
  { value: 'off_screen_act', label: 'Off-screen Act' },
];
export const STATUSES = [
  { value: 'apologized', label: 'Apologized' },
  { value: 'scene_removed_edited', label: 'Scene Removed/Edited' },
  { value: 'unaddressed', label: 'Unaddressed' },
  { value: 'disputed', label: 'Disputed' },
];
export const SOURCE_KINDS = [
  { value: 'youtube', label: 'YouTube video' },
  { value: 'news', label: 'News article' },
  { value: 'social_archive', label: 'Archived social post' },
  { value: 'image', label: 'Screenshot / image' },
  { value: 'other', label: 'Other (official document, etc.)' },
];
export const label = (list: { value: string; label: string }[], v: string) =>
  list.find((x) => x.value === v)?.label ?? v;

// TODO: replace with your real contact address
export const CONTACT_EMAIL = 'corrections@your-domain.com';

export const MISSION_HEADLINE =
  'A civilisation that has endured invasion and colonial rule deserves an accurate public record.';
export const MISSION_BODY =
  'Hindu communities carry centuries of invasion, colonial rule and cultural disconnection. We believe that history makes it worth recording, carefully and without exaggeration, when public figures mock, misrepresent or demean Hindu faith. This archive documents what was said or shown, links the primary sources, and includes the person\u2019s own response. It does not claim to know anyone\u2019s intent. Readers can judge for themselves.';
