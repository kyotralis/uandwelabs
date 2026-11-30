const EMAIL_SPLIT_PATTERN = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g
const EMAIL_EXACT_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

/**
 * Builds an Outlook Web compose deeplink for a recipient address and optional subject/body.
 */
export function getOutlookComposeUrl(email, { subject, body } = {}) {
  const params = [`to=${encodeURIComponent(email)}`]
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `https://outlook.office365.com/mail/deeplink/compose?${params.join('&')}`
}

/**
 * Opens Outlook Web compose in a new browser tab for the given email.
 */
export function openOutlookCompose(email, options) {
  if (!email || typeof window === 'undefined') return
  const outlookComposeUrl = getOutlookComposeUrl(email, options)
  window.open(outlookComposeUrl, '_blank', 'noopener,noreferrer')
}

/**
 * Renders plain text with inline email addresses converted into Outlook Web compose links.
 */
export function renderTextWithOutlookEmails(
  text,
  linkClassName = 'underline underline-offset-4 text-neutral-900 hover:text-black font-medium cursor-pointer'
) {
  if (typeof text !== 'string' || !text.includes('@')) return text
  const parts = text.split(EMAIL_SPLIT_PATTERN)
  if (parts.length === 1) return text

  return parts.map((part, idx) => {
    if (!EMAIL_EXACT_PATTERN.test(part)) return part
    const composeUrl = getOutlookComposeUrl(part)
    return (
      <a
        key={`email-${idx}`}
        href={composeUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => {
          e.preventDefault()
          openOutlookCompose(part)
        }}
        className={linkClassName}
      >
        {part}
      </a>
    )
  })
}
