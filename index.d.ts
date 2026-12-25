import type { AstroIntegration } from 'astro'

export interface Options {
  /**
   * Public key of your site. Copy it from Settings in your Deckflag dashboard.
   * Without a key the site builds as usual and the chat stays off.
   * @example 'st_0123456789abcdefghij'
   */
  siteKey?: string | undefined
}

/** Adds the Deckflag live chat to every page. */
export default function deckflag(options?: Options): AstroIntegration
