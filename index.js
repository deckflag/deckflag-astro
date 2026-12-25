const ORIGIN = 'https://deckflag.com'

/**
 * Astro writes this into every page as is, so keep it short.
 * The chat puts itself next to <body>, so it survives the navigations of `<ClientRouter />`, and the router
 * doesn't run a script again if the previous page had the same one.
 */
const loader = (siteKey) => `{
  const script = document.createElement('script')
  script.src = '${ORIGIN}/embed.js'
  script.dataset.site = '${siteKey}'
  document.head.append(script)
}`

/** Lets the chat script through the site's own Content Security Policy, if Astro generates one. */
function allowScript(config, updateConfig) {
  // Astro 5 has the policy among its experiments.
  const section = ['security', 'experimental'].find((name) => config[name]?.csp)
  if (!section) return
  // `csp: true` turns into an object here, and Astro fills in the defaults only before the integrations run.
  const { algorithm = 'SHA-256', scriptDirective } = config[section].csp
  const sources = scriptDirective?.resources ?? []
  // Any source in this list replaces the default 'self', so an empty list needs it back.
  const defaults = sources.length ? [] : ["'self'"]
  const source = sources.some(({ kind }) => kind === 'element') ? { resource: ORIGIN, kind: 'element' } : ORIGIN
  updateConfig({ [section]: { csp: { algorithm, scriptDirective: { resources: [...defaults, source] } } } })
}

/** @type {typeof import('./index.js').default} */
export default function deckflag({ siteKey } = {}) {
  const key = siteKey?.trim()
  if (key && !/^st_[a-z0-9]{20}$/.test(key)) {
    throw new Error(`"${key}" isn't a site key. It's st_ and 20 lowercase letters or digits. Copy it from Settings in your Deckflag dashboard: ${ORIGIN}/app`)
  }
  return {
    name: 'deckflag-astro',
    hooks: {
      'astro:config:setup'({ config, command, isRestart, injectScript, logger, updateConfig }) {
        if (!key) {
          logger.warn(`The chat is off: there's no site key. Copy it from Settings in your dashboard (${ORIGIN}/app) and add it to your Astro config: deckflag({ siteKey: 'st_…' })`)
          return
        }
        if (command === 'dev' && !isRestart) logger.info("The chat works on localhost too. What you write there goes to your team's group as a test.")
        injectScript('head-inline', loader(key))
        allowScript(config, updateConfig)
      },
    },
  }
}
