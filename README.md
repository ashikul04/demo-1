# ARCHSPACE - Premium Architecture & Interior Design Website

A modern, full-stack website built for an architecture and interior design firm based in Dhaka, Bangladesh. Features a stunning minimal design with smooth animations, project showcases, blog, and admin dashboard.

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Deployment**: Vercel-ready

## Features

### Public Pages
- ✅ **Home**: Fullscreen hero, featured projects, services preview, testimonials slider
- ✅ **Projects**: Filterable grid (Residential/Commercial/Interior/Landscape)
- ✅ **Project Details**: Large image gallery with fullscreen view
- ✅ **About**: Studio philosophy, team section, core values
- ✅ **Services**: Architecture, Interior Design, Landscape services with process timeline
- ✅ **Blog**: CMS-based blog with clean reading layout
- ✅ **Contact**: Form submission, WhatsApp button, Google Maps integration

### Admin Dashboard
- ✅ **Authentication**: Secure login with Supabase Auth
- ✅ **Dashboard**: Overview with statistics
- ✅ **Project Management**: Add, edit, delete projects
- ✅ **Blog Management**: Create and manage blog posts
- ✅ **Testimonial Management**: Manage client testimonials

### Design Features
- ✅ Minimal, high-end architectural aesthetic
- ✅ Large typography with generous white space
- ✅ Grid-based layouts
- ✅ Smooth hover effects and animations
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Dark/light mode support
- ✅ SEO optimized with React Helmet
- ✅ Fast loading and optimized images

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

#### Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully provisioned

#### Get Your Credentials
1. Go to Project Settings > API
2. Copy your `Project URL` and `anon public` key

#### Configure Environment Variables
Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

#### Run Database Migrations
The database schema and sample data are already applied. If you need to reset:

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run the migration files in order from `supabase/migrations/`

### 4. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 5. Create Admin User

To access the admin dashboard (`/admin`), you need to create a user:

1. Go to your Supabase dashboard
2. Navigate to Authentication > Users
3. Click "Add user" and create an admin account
4. Use these credentials to log in at `/admin/login`

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout
│   ├── project/         # ProjectCard
│   ├── ui/              # shadcn/ui components
│   ├── hero.tsx         # Hero section component
│   ├── testimonial-card.tsx
│   ├── theme-provider.tsx
│   └── mode-toggle.tsx
├── pages/
│   ├── home.tsx         # Landing page
│   ├── projects.tsx     # Project listing
│   ├── project-detail.tsx
│   ├── about.tsx
│   ├── services.tsx
│   ├── blog.tsx
│   ├── blog-post.tsx
│   ├── contact.tsx
│   └── admin/           # Admin dashboard pages
├── lib/
│   ├── supabase.ts      # Supabase client & types
│   └── utils.ts         # Utility functions
└── App.tsx              # Main app with routing
```

## Database Schema

### Tables
- **projects**: Portfolio projects with images and details
- **blog_posts**: Blog articles
- **testimonials**: Client testimonials
- **contact_submissions**: Contact form submissions
- **services**: Service offerings

All tables have Row Level Security (RLS) enabled:
- Public read access for published content
- Admin-only write access
- Public can submit contact forms

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

5. Add Environment Variables:
   ```
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

6. Click "Deploy"

Your site will be live at `https://your-project.vercel.app`

### 3. Custom Domain (Optional)

1. Go to Project Settings > Domains in Vercel
2. Add your custom domain
3. Update DNS records as instructed

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps API key for contact page | Optional |

## Sample Data

The project includes sample data with:
- 6 featured projects (various categories)
- 4 blog posts
- 6 testimonials
- 4 services

All sample images use Unsplash URLs. Replace with your own images in production.

## Customization

### Update Branding
1. Change "ARCHSPACE" in:
   - `src/components/layout/header.tsx`
   - `src/components/layout/footer.tsx`
   - `index.html` (title)

### Update Contact Information
1. Edit contact details in:
   - `src/components/layout/footer.tsx`
   - `src/pages/contact.tsx`

### Update Colors
1. Edit theme colors in `src/index.css`
2. Modify CSS variables under `:root` and `.dark`

### Add Your Projects
1. Log in to admin dashboard at `/admin`
2. Use Project Management to add your portfolio
3. Upload images and fill in details

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run typecheck    # Check TypeScript types
```

## Performance Optimizations

- Lazy loading images
- Code splitting with React Router
- Optimized Tailwind CSS
- Minified production build
- Automatic image optimization on Vercel

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use for your projects

## Support

For issues or questions:
1. Check the documentation above
2. Review Supabase docs at [supabase.com/docs](https://supabase.com/docs)
3. Review shadcn/ui docs at [ui.shadcn.com](https://ui.shadcn.com)

---

Built with ❤️ using modern web technologies
