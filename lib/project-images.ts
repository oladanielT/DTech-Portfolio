/** Default mock screenshots per project slug */
export const projectImageMap: Record<string, string> = {
  'fooddash-platform': '/images/projects/fooddash.svg',
  'urban-threads-store': '/images/projects/ecommerce.svg',
  'bookwise-scheduling': '/images/projects/booking.svg',
  'university-portal': '/images/projects/university.svg',
  'launchpad-saas-landing': '/images/projects/saas-landing.svg',
  'research-data-portal': '/images/projects/research-portal.svg',
}

export const defaultProfileImage = '/images/daniel-profile.svg'

const mockImagePaths = new Set(Object.values(projectImageMap))

export function resolveProjectImage(slug: string, image?: string) {
  const mock = projectImageMap[slug] ?? '/images/projects/default.svg'

  if (!image || image.includes('placeholder')) return mock
  if (mockImagePaths.has(image)) return image

  // Custom image uploaded via admin (URL or non-mock path)
  if (image.startsWith('http') || image.startsWith('/uploads')) return image

  return mock
}
