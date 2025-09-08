# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a **Photo Badge Generator** Angular application (despite the README referencing "PhotoTemplateApp" - the actual app creates photo badges). The application allows users to upload a photo and overlay it onto a badge template, then download the final composite image.

**Key Technologies:**
- Angular 20.2.x (latest standalone components architecture)
- TypeScript 5.9.x
- SCSS for styling
- html2canvas library for image generation
- Canvas API for image composition

## Architecture

**Standalone Components Architecture:**
- Uses Angular's modern standalone components (no NgModule)
- Bootstrap via `bootstrapApplication()` in `main.ts`
- App configuration in `app.config.ts`

**Component Structure:**
```
src/app/
├── app.ts                    # Root app component
├── app.config.ts            # Application configuration
├── photo-editor/            # Main photo editing functionality
    └── photo-editor.component.ts
```

**Core Functionality:**
- `PhotoEditorComponent`: Handles photo upload, template overlay, and image generation using Canvas API
- Template image located in `src/assets/images/template.jpeg`
- Uses circular masking for user photos
- Canvas-based image composition (not html2canvas despite the import)

## Development Commands

**Development Server:**
```bash
npm start
# or
ng serve
```
*Runs on http://localhost:4200 with live reload*

**Build Commands:**
```bash
# Production build
npm run build
# or
ng build

# Development build with file watching
npm run watch
# or 
ng build --watch --configuration development
```
*Build artifacts stored in `dist/` directory*

**Testing:**
```bash
# Run unit tests with Karma
npm test
# or
ng test
```

**Code Generation:**
```bash
# Generate new component
ng generate component component-name

# View all available schematics
ng generate --help
```

## Code Style & Standards

**Prettier Configuration (in package.json):**
- Print width: 100 characters
- Single quotes preferred
- Angular HTML parser for templates

**File Conventions:**
- SCSS for styling
- Standalone components
- Component prefix: `app`

## Project Specific Notes

**Image Processing Workflow:**
1. User uploads photo via file input
2. Photo displayed in circular container using CSS
3. Canvas API composites template + user photo
4. Final image downloaded as PNG with timestamp

**Key Dependencies:**
- `html-to-image` (imported but Canvas API used instead)
- `@angular/forms` for form handling
- RxJS for reactive programming

**Development Considerations:**
- Template image is fixed-size - component calculates circle dimensions dynamically
- Error handling implemented for canvas operations
- Processing state management for download operations
- French comments in code (maintain consistency)

## Chat Bot Integration Notes (Rule-based)

For chat bot discussion features, use:
- `icone-bus.png` icon for Dem Dikk
- `logo-annimation.png` for Karangue bot
- Enable automatic scrolling for chat windows
