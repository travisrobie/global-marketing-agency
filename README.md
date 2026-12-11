# Agency Website: Statamic 4

The marketing site for the New York office of an advertising agency. It covers case studies, news, people, careers and the legal/privacy pages. It is built on [Statamic 4](https://statamic.dev) (Laravel 10) with flat-file content and Antlers templates.

> On this branch, contact emails, staff names and headshot paths are generic placeholders.

## Stack

- **Backend:** PHP 8.1+, Laravel 10, Statamic 4 (flat-file, no database required for content)
- **Device detection:** [`matomo/device-detector`](https://github.com/matomo-org/device-detector)
- **Front-end build:** Grunt (Sass, JSHint, Uglify, Concat, Watch + LiveReload)
  - Built on **Node 9.11.2** (see the note in `gruntfile.js`). Newer Node versions may need dependency updates.
- **Front-end libraries:** jQuery, GSAP (TweenLite / TimelineLite / CSSPlugin / EasePack), Swiper, OverlayScrollbars, imagesLoaded, js-cookie, Underscore

## Setup

```bash
composer install
cp .env.example .env
php artisan key:generate
npm install
php artisan serve        # or serve the public/ folder with Valet, Herd, etc.
```

The control panel is at `/cp`. Create a user with `php please make:user`.

## Front-end build

```bash
npx grunt          # watch: Sass + JS rebuild, LiveReload on public/ and views
npx grunt vendor   # bundle third-party JS into public/js/vendor_bundle.js
```

| Source | Output |
| --- | --- |
| `resources/sass/master.scss` | `public/css/master.css` |
| `resources/js/master.js` | `public/js/master.min.js` |
| `resources/js/{about,careers,people,policies,case_studies}.js` | `public/js/*.min.js` |
| `resources/js/vendor/*.js` | `public/js/vendor_bundle.js` |

Sass is split into `partials/` (reset, fonts, mixins, base styles) and `template/` (one file per page or section).

## Content model

Content lives in `content/` as Markdown/YAML. Its fields are defined by the blueprints in `resources/blueprints/`.

| Collection | Route | Template | Notes |
| --- | --- | --- | --- |
| `pages` | `/{parent_uri}/{slug}` | per-page | About, People, Careers, News, Home projects |
| `projects` | `/{slug}` | `projects` | Case studies (`project` blueprint) |
| `news` | n/a | `news` | News posts (`news_post` blueprint) |

Also included:
- `tags` taxonomy
- `global` globals set
- `contact` form (`resources/forms/contact.yaml`)

## Templates

```
resources/views/
├── layouts/
│   ├── layout.antlers.html        # main site layout (GA, scripts, nav)
│   └── login.antlers.html         # preview-login layout
├── partials/
│   ├── project_content.antlers.html
│   ├── projects_grid_carousel.antlers.html
│   └── social_share.antlers.html
├── about / careers / people / news / projects / default
└── policies + privacy_* (notice, shield, terms, ccps, cookies)
```

## Custom code

**`{{ device }}` tag** ([app/Tags/Device.php](app/Tags/Device.php)) returns `smartphone`, `tablet` or `desktop` based on the request's user agent. Use it in templates to serve device-specific markup:

```antlers
{{ if {device} == "desktop" }} … {{ /if }}
```

**Custom routes** ([routes/web.php](routes/web.php)):

| URL | View |
| --- | --- |
| `/login` | `preview_login` (unprotected preview login) |
| `/legals` | `policies` |
| `/privacy-notice` | `privacy_notice` |
| `/privacy-shield-policy` | `privacy_shield` |
| `/terms-of-use` | `privacy_terms` |
| `/california-consumer-privacy-statement` | `privacy_ccps` |
| `/cookie-policy` | `privacy_cookies` |

## Directory map

```
app/Tags/            custom Antlers tags
config/statamic/     Statamic configuration
content/             collections, globals, taxonomies, trees
public/              web root: built css/js, assets/, now-next/ (fonts, images)
resources/
  blueprints/        content field definitions
  fieldsets/
  forms/
  js/                page scripts + vendor libraries
  sass/              styles
  views/             Antlers templates
routes/web.php       custom Statamic routes
users/               CP users (gitignored)
```

## Notes

- `.env` and `users/` are gitignored. Never commit them.
- Headshot and team photo paths in `content/collections/pages/people.md` point to placeholder files that are not in the repo.
- `config/statamic/protect.php` still contains Statamic's default `password` scheme (`'secret'`). It is not applied by default; change it before enabling password protection.
- Google Analytics is wired up in `layout.antlers.html` and `resources/js/master.js`. Swap in your own property ID.
