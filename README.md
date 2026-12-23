# Mar Thoma Dhyanatheeram

Website for Mar Thoma Dhyanatheeram, a lakeside retreat and meditation centre of the Mar Thoma Syrian Church on Perungalam Island, Kollam, Kerala. The site introduces the retreat, accommodation, gathering spaces, local experiences, and travel information.

**Website:** [marthomadhyanatheeram.com](https://marthomadhyanatheeram.com)

## Features

- Responsive navigation and layouts for mobile and desktop visitors.
- Accommodation listings with room details, amenities, and photo galleries.
- Facilities for retreats and gatherings, including conference spaces, an amphitheater, and the Lakeview Restaurant.
- Local experiences, location maps, directions, and boat travel information.
- Leadership profiles and an interactive website inauguration page.
- Booking enquiries through telephone, email, and WhatsApp links.
- Social sharing, page metadata, canonical URLs, structured data, and a sitemap.
- Static prerendered pages with client hydration.

The project is a static informational website. Booking enquiries use contact links; there is no booking backend or payment integration in this repository.

## Technology

- Angular 22 with standalone components, signals, and Angular Router.
- TypeScript 6 and CSS.
- Angular SSR tooling for build-time prerendering.
- Locally hosted images, videos, and fonts in `public/assets/`.

## Local development

Use Node.js 24.15 or later within the 24.x release line and npm. The repository's GitHub Actions workflow uses Node.js 24, and `netlify.toml` pins Node.js 24.22.1.

From the project directory:

```sh
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). The development server reloads when source files change. No environment variables or API keys are required for the current application.

### Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile. |
| `npm start` | Start the Angular development server. |
| `npm run dev` | Alias for the development server. |
| `npm run build` | Create the production build and prerender pages into `build/`. |

There are currently no test or lint scripts in `package.json`.

## Pages

| Route | Content |
| --- | --- |
| `/` | Retreat overview, experiences, facilities, location, and travel information. |
| `/accommodation/` | Rooms, suites, dormitories, and stay enquiries. |
| `/leadership/` | Church and project leadership. |
| `/inauguration/` | Interactive website launch page, marked `noindex`. |

The configured hosting redirects send `/retreats` to the homepage's gathering facilities section and `/visit` to its location section.

## Project structure

```text
src/
  app/
    app.ts / app.html             Shared navigation, footer, and site shell
    app.config.ts                 Router and hydration configuration
    app.routes.ts                 Routes and page metadata
    home.ts / home.html           Homepage content and interactions
    accommodation.*               Accommodation page
    stay-rooms.ts                 Shared room details and gallery data
    stay-room-highlights.*        Shared accommodation highlights
    facility-dialogs.*            Facility and room dialogs
    leadership.*                  Leadership page
    inauguration.*                Website launch experience
    seo.ts                        Metadata, canonical URLs, and structured data
  styles/site.css                 Global styles
  index.html                      HTML document and initial metadata
  main.ts                         Browser entry point
  main.server.ts                  Prerendering configuration
public/
  assets/                         Images, videos, fonts, and font licenses
  robots.txt                      Crawler instructions
  sitemap.xml                     Public page URLs
  404.html                        Static error page
  _headers / _redirects           Static hosting rules
.github/workflows/pages.yml       GitHub Pages build and deployment
angular.json                      Angular build configuration
netlify.toml                      Netlify build, redirects, and headers
CNAME                             Custom domain declaration
```

## Updating content

- **Homepage:** Edit `src/app/home.html` and the content and gallery data in `src/app/home.ts`.
- **Rooms and amenities:** Update `src/app/stay-rooms.ts`; adjust the accommodation and shared highlight templates when needed.
- **Contact information:** Update `src/app/app.html` and the organization details in `src/app/seo.ts` together.
- **Leadership:** Edit `src/app/leadership.ts` and `src/app/leadership.html`.
- **Images and media:** Add files to `public/assets/` and reference them as `assets/filename.ext` in the application. Include descriptive alternative text for images.
- **Styling:** Edit `src/styles/site.css` or the relevant page stylesheet.
- **New pages:** Register the route in `src/app/app.routes.ts`, add its prerender entry in `src/main.server.ts`, and include indexable pages in `public/sitemap.xml`.
- **Domain or SEO:** Keep `src/app/seo.ts`, `src/index.html`, route metadata, `public/robots.txt`, `public/sitemap.xml`, hosting redirects, and `CNAME` consistent.

Run `npm run build` after changes. Check affected pages at desktop and mobile sizes, including navigation, galleries, dialogs, and enquiry links. External services such as Google Maps and WhatsApp require an internet connection.

## Deployment

The application builds to static files in `build/`; production hosting does not require a running Node.js server.

### Netlify

The included `netlify.toml` configures:

- Build command: `npm run build`
- Publish directory: `build`
- Node.js version: `24.22.1`
- Canonical domain redirects, section shortcuts, and response headers

For a repository containing this project in a subdirectory, set Netlify's base directory to that project directory.

### GitHub Pages

The workflow in `.github/workflows/pages.yml` installs dependencies, builds the site, uploads `build/`, and deploys to GitHub Pages. It runs on pushes to `main` and can also be triggered manually.

Configure the repository's Pages source as GitHub Actions. The root `CNAME` records `marthomadhyanatheeram.com`; configure the custom domain and DNS in the hosting settings as well.

### Other static hosts

Publish the contents of `build/`. Ensure direct requests to prerendered page paths work, and configure equivalent redirects and headers if the host does not support the included hosting configuration files.
