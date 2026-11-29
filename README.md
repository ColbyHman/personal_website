[![Build Status](https://jenkins.colbyahillman.com/job/Personal%20Website/badge/icon?style=flat-square)](https://jenkins.colbyahillman.com/job/Personal%20Website/)

# Portfolio Website

Colby Hillman's personal site. Built with standalone Angular 22 (no NgModules,
no Angular Material, no Bootstrap) and deployed to S3 + CloudFront via GitHub
Actions (see `.github/workflows`). Also buildable as a Docker/nginx image for
self-hosting (see `Dockerfile`).

Design system: CSS custom properties in `src/styles.scss`, with a
light/dark theme toggle persisted to `localStorage` (`ThemeService`).
Projects and Fun Stuff content live in `src/app/services/project.service.ts`
— edit that file to add/update/remove entries, both pages read from it.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The
application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You
can also use `ng generate directive|pipe|service|class|guard|interface|enum`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in
`dist/personal_website/browser`.

## Tests

Run `ng test` to execute unit tests via Karma.
