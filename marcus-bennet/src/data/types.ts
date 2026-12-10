export type Media = { src?: string; alt: string; caption?: string }
export type Resource = { label: string; url: string }
export type Project = {
  slug: string; title: string; subtitle: string; category: 'Engineering' | 'Creative'; date: string;
  role: string; featured: boolean; overview: string; objective?: string; contributions: string[];
  video?: string; technologies: string[]; cover: Media; gallery: Media[]; resources: Resource[]; organization?: string; status?: string; duration?: string;
}
export type ExperienceItem = {
  slug: string; title: string; organization: string; period: string; category: string;
  overview: string; contributions: string[]; skills: string[]; logo: Media; gallery: Media[];
}
export type Certificate = { slug: string; title: string; issuer: string; description: string; issueDate?: string; validUntil?: string; image: Media; file?: string; verificationUrl?: string }
export type Achievement = { slug: string; competition: string; year: string; award: string; organizer: string; role: string; gallery: Media[]; certificate?: string; videoUrl?: string }
export type GalleryItem = Media & { slug: string; title: string; category: string; year?: string; description?: string }
