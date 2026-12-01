# LimpaInsta

**Find out who doesn't follow you back on Instagram — entirely in your browser.**

LimpaInsta reads the data export that Instagram itself provides and tells you which accounts you follow that don't follow you back, and which follow requests are still pending. Your lists are never uploaded anywhere: there is no backend, no database and no tracking of the data you analyze.

*Em português:* o LimpaInsta lê o arquivo de dados que o próprio Instagram fornece e mostra quem você segue e não te segue de volta, além de pedidos de seguir pendentes. Tudo roda no seu navegador; nenhuma lista sai do seu dispositivo.

## Features

- **Non-followers list** — compare `followers_*.json` and `following.json` and see who doesn't follow back.
- **Instagram export `.zip` support (beta)** — drop the whole `.zip`; the app finds the right files by itself (via [`fflate`](https://github.com/101arrowz/fflate), in the browser).
- **Large accounts** — handles accounts with more than 10k followers, where Instagram splits the export into several `followers_N.json` files; duplicates are removed.
- **Flexible input** — upload files, drag and drop, or paste the raw text copied from Instagram.
- **Pending follow requests** — a dedicated page for requests you sent that are still waiting.
- **One-by-one review mode** and **list export** (`.txt`).
- **Mark deactivated profiles** locally (saved only in your browser's `localStorage`).
- **Bilingual UI** — Portuguese and English.

## Privacy by design

All parsing happens client-side (see [`src/lib/instagram.ts`](src/lib/instagram.ts)). The app does not log in to Instagram, does not ask for your password and does not send your followers/following lists to any server.

## Tech stack

- [TanStack Start](https://tanstack.com/start) + TanStack Router
- React + TypeScript
- Tailwind CSS + shadcn/ui (Radix UI)
- `fflate` for in-browser ZIP extraction

## Getting started

```sh
git clone https://github.com/eomath/limpainstaaaa.git
cd limpainstaaaa
bun install   # or: npm install
bun run dev   # or: npm run dev
```

Other scripts: `build`, `preview`, `lint`, `format`.

## Contributing

Issues and pull requests are welcome. Good places to start:

- Improve the username parser for new Instagram export formats (`src/lib/instagram.ts`).
- Add more languages (`src/lib/messages.ts`).
- Add automated tests for the parsing utilities.
- Improve accessibility and the mobile experience.

Please open an issue first for larger changes.

## Disclaimer

LimpaInsta is an independent project and is not affiliated with, endorsed by or sponsored by Instagram or Meta.

## License

[MIT](LICENSE) © 2026 Matheus Moura
