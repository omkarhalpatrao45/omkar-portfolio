# Public assets

Files in `public/` are served directly by the site and may be downloaded by visitors. Include only assets approved for public display. Never place private resumes, identity documents, credentials, confidential datasets, or other people's personal information here.

## Current assets

- `branding/favicon.svg` and `branding/logo.svg`: site branding.
- `profile/Omkar Passport.png`: configured profile photograph (`src/data/profile.ts`).
- `projects/sales-data-analysis/`: sales-analysis charts.
- `projects/thomas-cook-hotel-booking/`: booking interface screenshots.
- `projects/yatra-ai/yatraai-dashboard.jpg`: YatraAI dashboard screenshot.
- `projects/smart-hire/resume-screening.jpg`: SmartHire screenshot with uploaded filenames anonymized.

Project image paths and meaningful alt text are configured per project in `src/data/projects.ts`. Keep screenshot assets in the matching project folder and update its data record when adding or replacing an image.

## Optional assets

The application supports optional certificate previews and achievement photos. Add those assets only when approved originals are available, then configure root-relative paths and descriptive alt text in `src/data/certifications.ts` or `src/data/achievements.ts`. Do not use placeholder files or fabricate certificate imagery.

The Open Graph image belongs at `branding/social-preview.png`. Keep it at 1200 × 630 pixels and update `index.html` if the asset path changes.
