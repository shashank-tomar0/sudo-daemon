# Shashank Tomar

Personal portfolio built with Next.js 15, React 19, Tailwind CSS 4 and Motion.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [localhost:3000](http://localhost:3000). Use Ctrl+K or ⌘K to search pages, projects and links. Press D to switch themes.

For a production preview, stop the development server, run `npm run build`, then run `npm start -- --hostname 127.0.0.1`.

## Update the portfolio

- Edit the introduction, social links and avatar paths in `lib/content/profile.ts`.
- Add screenshots to `public/projects/` and import them in `lib/content/projects.ts`. Assign the import to the project’s `image` field, as in `image: pry`. The first two projects appear on the homepage. The preview fits the whole screenshot over the shared [halftone background](public/projects/halftone.png). Until an image is added, the card displays its title.
- Set the employer's `logo` in `lib/content/experience.ts`. Edit skills in `stack.ts` and achievements in `milestones.ts` in the same folder.
- Replace `public/cv.pdf` to update the résumé. Review its contact details before publishing.
- Update the canonical domain and social preview copy in `lib/content/site.ts`.

## Optional services

The contact form opens an email draft by default. To enable server delivery, set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` in `.env.local`. Optional overrides are `SMTP_FROM` and `CONTACT_TO`.

For live contributions, set a server-only `GITHUB_TOKEN`. For a local snapshot with the GitHub CLI signed in, run the following command from the project root.

```sh
gh api graphql -f query='query{user(login:"shashank-tomar0"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}' --jq '.data.user.contributionsCollection.contributionCalendar' > .github-calendar.json
```

The activity section hides when no data is available. Both the local snapshot and environment files are ignored by Git. Rate limits use process memory unless Upstash Redis is configured.
