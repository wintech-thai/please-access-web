// derive a sibling subdomain from the current site's own hostname, e.g.
// web-dev.please-access.com -> admin-dev.please-access.com
// please-access.com         -> admin.please-access.com
export function deriveSiblingDomain(hostname: string, targetPrefix: string): string {
  if (hostname.startsWith('web-')) {
    return `${targetPrefix}-${hostname.slice('web-'.length)}`
  }
  if (hostname.startsWith('web.')) {
    return `${targetPrefix}.${hostname.slice('web.'.length)}`
  }
  return `${targetPrefix}.${hostname}`
}
