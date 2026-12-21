export interface FallbackMediaEntry {
  url: string;
  alt: string;
  sourcePage: string;
}

/**
 * Centralised, verified, license-safe photography (Unsplash License) used when
 * the backend API is unreachable, returns null/empty image_url, or an image
 * fails to load. All URLs verified HTTP 200 (image/jpeg).
 */
export const FALLBACK_MEDIA = {
  homeHero: {
    url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1400&q=80',
    alt: 'Academic leadership and corporate education strategy meeting in a contemporary glass boardroom with laptops',
    sourcePage:
      'https://unsplash.com/photos/man-standing-in-front-of-people-sitting-beside-table-with-laptop-computers-gMsnXqILjp4',
  },
  companyHero: {
    url: 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=1400&q=80',
    alt: 'Institutional leadership team collaborating in a governance and strategy discussion around a conference table',
    sourcePage:
      'https://unsplash.com/photos/group-of-people-sitting-beside-rectangular-wooden-table-with-laptops-faEfWCdOKIg',
  },
  ecosystemHero: {
    url: 'https://images.unsplash.com/photo-1629904869392-ae2a682d4d01?auto=format&fit=crop&w=1400&q=80',
    alt: 'Educators and learners collaborating across modern digital workstations in a sunlit contemporary workspace',
    sourcePage:
      'https://unsplash.com/photos/people-working-in-sunlit-office-workspace-AQTA5E6mCNU',
  },
  contactHero: {
    url: 'https://images.unsplash.com/photo-1686771416282-3888ddaf249b?auto=format&fit=crop&w=1400&q=80',
    alt: 'Two professionals shaking hands across a desk during an institutional partnership consultation',
    sourcePage:
      'https://unsplash.com/photos/a-man-and-a-woman-shaking-hands-in-front-of-a-laptop-qFSQFSmfZkA',
  },
  schoolEducation: {
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80',
    alt: 'Teacher guiding school students in a contemporary classroom as learners engage with classwork',
    sourcePage:
      'https://unsplash.com/photos/students-in-classroom-with-teacher-presenting-zFSo6bnZJTw',
  },
  higherEducation: {
    url: 'https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1400&q=80',
    alt: 'Diverse group of college and university students collaborating on an applied academic project around a laptop',
    sourcePage:
      'https://unsplash.com/photos/diverse-group-of-students-collaborating-around-a-laptop--X4Qx4_4iMU',
  },
  caseEmployability: {
    url: 'https://images.unsplash.com/photo-1758518730162-09a142505bfd?auto=format&fit=crop&w=1200&q=80',
    alt: 'Career mentor conducting a structured mock interview and employability guidance session',
    sourcePage:
      'https://unsplash.com/photos/woman-in-suit-interviews-man-across-table-Hl1HIQ0fmQk',
  },
  caseCommunication: {
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students participating in an interactive communication and presentation skills workshop',
    sourcePage:
      'https://unsplash.com/photos/a-group-of-people-in-a-room-with-a-projector-screen-1-aA2Fadydc',
  },
  caseHackathon: {
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Interdisciplinary student team collaborating with laptops during a coding and innovation hackathon',
    sourcePage:
      'https://unsplash.com/photos/group-of-people-using-laptop-computer-QckxruozjRg',
  },
  caseFdp: {
    url: 'https://images.unsplash.com/photo-1655337690778-694dda7f4454?auto=format&fit=crop&w=1200&q=80',
    alt: 'Educators and faculty participants engaged in a faculty development training seminar',
    sourcePage:
      'https://unsplash.com/photos/adults-attending-workshop-in-sunlit-room-yCs7YTwEw2w',
  },
  leadership: {
    url: 'https://images.unsplash.com/photo-1758518729314-b02874db8c37?auto=format&fit=crop&w=1200&q=80',
    alt: 'Portrait of an academic and institutional leader in tailored business attire',
    sourcePage:
      'https://unsplash.com/photos/a-man-in-a-light-blue-suit-with-glasses-k3pW97tvVPs',
  },
} as const satisfies Record<string, FallbackMediaEntry>;

export type FallbackMediaKey = keyof typeof FALLBACK_MEDIA;

const CASE_STUDY_FALLBACK_ORDER: FallbackMediaEntry[] = [
  FALLBACK_MEDIA.caseEmployability,
  FALLBACK_MEDIA.caseCommunication,
  FALLBACK_MEDIA.caseHackathon,
  FALLBACK_MEDIA.caseFdp,
];

/**
 * Selects the closest topic-matched fallback photograph for a case study or
 * transformation poster item based on its title or metric label.
 */
export function getCaseStudyFallback(
  title?: string | null,
  metricLabel?: string | null,
  index = 0
): FallbackMediaEntry {
  const haystack = `${title || ''} ${metricLabel || ''}`.toLowerCase();
  if (/(employability|career|placement|interview|industry)/.test(haystack)) {
    return FALLBACK_MEDIA.caseEmployability;
  }
  if (/(english|communication|speaking|writing|language)/.test(haystack)) {
    return FALLBACK_MEDIA.caseCommunication;
  }
  if (/(hackathon|innovation|coding|prototype|project|digital|ai)/.test(haystack)) {
    return FALLBACK_MEDIA.caseHackathon;
  }
  if (/(faculty|fdp|educator|teacher|pedagogy|training|workshop)/.test(haystack)) {
    return FALLBACK_MEDIA.caseFdp;
  }
  return CASE_STUDY_FALLBACK_ORDER[index % CASE_STUDY_FALLBACK_ORDER.length];
}
