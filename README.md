# Agentic Greeting

An autonomously generated Next.js 14 single page that delivers a polished greeting experience with custom styling—ready to deploy on Vercel.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` to preview the page.

3. Create a production build:
   ```bash
   npm run build
   npm start
   ```

## Deployment

Deployments target Vercel. After building, run:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-94427ed6
```

## Project Structure

```
app/
  layout.tsx         Application shell
  page.tsx           Landing page content
  page.module.css    Component-scoped styles
  globals.css        Global resets and fonts
next-env.d.ts        Next.js TypeScript definitions
next.config.js       Next.js configuration
package.json         Scripts & dependencies
tsconfig.json        TypeScript configuration
```

## Tech Stack

- [Next.js 14 (App Router)](https://nextjs.org/)
- [React 18](https://react.dev/)
- TypeScript
- Custom CSS modules

## License

MIT © 2024 Autonomous Generation
