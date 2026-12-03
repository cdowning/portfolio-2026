import type { ContactLink } from '~/types/content'

export function getResumeSocialLinks(contacts: readonly ContactLink[]) {
  return contacts.filter(({ label }) => label === 'LinkedIn' || label === 'GitHub')
}

export function formatResumeUrl(href: string) {
  return href.replace(/^https?:\/\/(?:www\.)?/, '').replace(/\/$/, '')
}
