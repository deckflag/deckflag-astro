# deckflag-astro

Adds the [Deckflag](https://deckflag.com) live chat to every page of your [Astro](https://astro.build) site. Visitors write in the chat, and people on your team answer from a Telegram group. Every answer comes from a person.

The package is free. The chat is a paid service: $12 a month, or $120 if you pay by the year. One plan covers up to 10 sites and any number of people. The first month is free: you add a card at the end of the setup, and the first payment is taken when the month ends, unless you cancel before it. We don't sell in the United States and its territories yet.

If you don't have a site key yet, [set up the chat](https://deckflag.com/start) first.

Not affiliated with Astro or Telegram.

## Install

```sh
npx astro add deckflag-astro
```

Then add your site key to `astro.config.mjs`. Copy it from **Settings** in your Deckflag dashboard, it starts with `st_`.

```js
import { defineConfig } from 'astro/config'
import deckflag from 'deckflag-astro'

export default defineConfig({
  integrations: [deckflag({ siteKey: 'st_YOUR_SITE_KEY' })],
})
```

Build and publish the site, and the chat is there. The key is public, so you can keep it in the config.

To install by hand, run `npm install deckflag-astro` and add the lines above yourself.

## Good to know

- **Local development.** The chat works on `localhost` too, with the same key. What you write there comes to your team's group as a test, without a sound. Previews at your host's own address don't show the chat.
- **Client-side navigation.** With `<ClientRouter />`, an open chat stays open when the visitor goes to another page. There's nothing to set up.
- **Content Security Policy.** If you use Astro's `security.csp` (`experimental.csp` in Astro 5), the integration adds `https://deckflag.com` to the allowed scripts. If you list other directives yourself, such as `connect-src` or `img-src`, [allow the chat in them too](https://deckflag.com/docs/code#security-policy). If your host sends the policy as a header, it usually blocks inline scripts, and this integration adds one. Then put [the tag](https://deckflag.com/docs/astro) into your layout instead.
- **Test builds without the chat.** Leave the key empty and the chat stays off: `deckflag({ siteKey: process.env.CHAT_SITE_KEY })`.

Works with Astro 5, 6 and 7, static and server-rendered.

## Remove

Run `npm uninstall deckflag-astro` and delete `deckflag(…)` with its import from `astro.config.mjs`. Nothing else stays in your project.

## Privacy

The integration only adds the chat's script to your pages: it sends us nothing and stores nothing. The chat sets no cookies and saves nothing in the browser until a visitor opens it. Then it keeps a random code that finds the conversation again, what has been read and the chat's settings. Your team sees which page a visitor writes from, the site that brought them, their language and whether they're on a phone. The full list is in the [privacy policy](https://deckflag.com/privacy).

## Help

[Documentation](https://deckflag.com/docs/astro) · [hello@deckflag.com](mailto:hello@deckflag.com)
