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
