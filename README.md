# KenapaIni? - MVP Web App

Portal explainer + viral context media yang fokus pada traffic tinggi.

## Tech Stack (Prototype)
- **Frontend**: React + Vite + Tailwind CSS
- **Routing**: Wouter (Lightweight router)
- **Styling**: Tailwind CSS v4 + Shadcn/UI
- **Data**: Mock Data (In-memory)

## Features Implemented
1. **Public Interface**
   - **Homepage**: Trending, Latest, and Topic sections.
   - **Article View**: Markdown rendering, SEO-ready structure, Related articles.
   - **Search**: Functional search UI filtering mock data.
   - **Responsive Design**: Mobile-first approach.

2. **Admin Interface**
   - **Login**: `/admin` (Mock login).
   - **Dashboard**: `/admin/dashboard` (List of articles).
   - **Editor**: `/admin/articles/new` (Markdown editor mockup).

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5000`

## SEO & Optimization Notes
- **Fonts**: Merriweather (Serif) for headings, Inter (Sans) for UI.
- **Meta Tags**: Open Graph and Twitter cards configured in `index.html`.
- **Performance**: Minimal dependencies, optimized image assets.

## Future Backend Integration (Roadmap)
To upgrade this to the full requested stack (Next.js/Laravel + SQLite):
1. Replace `mockData.ts` with API calls to backend.
2. Implement Auth middleware for `/admin` routes.
3. Connect Prisma/Eloquent to SQLite database.
4. Set up file storage for image uploads.
