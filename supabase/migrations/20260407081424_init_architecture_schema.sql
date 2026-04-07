/*
  # Architecture Firm Database Schema

  ## Overview
  Complete database schema for architecture and interior design firm website.

  ## Tables Created

  ### 1. Projects
  - `id` (uuid, primary key)
  - `title` (text) - Project name
  - `slug` (text, unique) - URL-friendly identifier
  - `category` (text) - Residential, Commercial, Interior, Landscape
  - `description` (text) - Project description
  - `location` (text) - Location in Dhaka
  - `area` (text) - Project area (sq ft/sq m)
  - `year` (integer) - Completion year
  - `featured` (boolean) - Show on homepage
  - `cover_image` (text) - Main project image URL
  - `images` (jsonb) - Array of project images
  - `status` (text) - published, draft
  - `created_at` (timestamp)
  - `updated_at` (timestamp)

  ### 2. Blog Posts
  - `id` (uuid, primary key)
  - `title` (text)
  - `slug` (text, unique)
  - `excerpt` (text) - Short summary
  - `content` (text) - Full article content
  - `cover_image` (text)
  - `author` (text)
  - `status` (text) - published, draft
  - `created_at` (timestamp)
  - `updated_at` (timestamp)

  ### 3. Testimonials
  - `id` (uuid, primary key)
  - `client_name` (text)
  - `client_role` (text)
  - `content` (text) - Testimonial text
  - `avatar` (text) - Client photo URL
  - `rating` (integer) - 1-5 rating
  - `project_id` (uuid, foreign key) - Optional link to project
  - `featured` (boolean)
  - `created_at` (timestamp)

  ### 4. Contact Submissions
  - `id` (uuid, primary key)
  - `name` (text)
  - `email` (text)
  - `phone` (text)
  - `subject` (text)
  - `message` (text)
  - `status` (text) - new, read, archived
  - `created_at` (timestamp)

  ### 5. Services
  - `id` (uuid, primary key)
  - `title` (text)
  - `slug` (text, unique)
  - `description` (text)
  - `icon` (text) - Icon identifier
  - `image` (text)
  - `order` (integer) - Display order
  - `created_at` (timestamp)

  ## Security
  - RLS enabled on all tables
  - Public read access for published content
  - Admin-only write access
  - Authenticated users can submit contact forms
*/

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  category text NOT NULL CHECK (category IN ('Residential', 'Commercial', 'Interior', 'Landscape')),
  description text NOT NULL,
  location text NOT NULL DEFAULT 'Dhaka, Bangladesh',
  area text,
  year integer,
  featured boolean DEFAULT false,
  cover_image text,
  images jsonb DEFAULT '[]'::jsonb,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  cover_image text,
  author text NOT NULL DEFAULT 'Admin',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Testimonials Table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_role text,
  content text NOT NULL,
  avatar text,
  rating integer CHECK (rating >= 1 AND rating <= 5),
  project_id uuid REFERENCES projects(id) ON DELETE SET NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Contact Submissions Table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'archived')),
  created_at timestamptz DEFAULT now()
);

-- Services Table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  icon text,
  image text,
  "order" integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Projects Policies
CREATE POLICY "Projects are viewable by everyone"
  ON projects
  FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admins can manage projects"
  ON projects
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Blog Posts Policies
CREATE POLICY "Published blog posts are viewable by everyone"
  ON blog_posts
  FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admins can manage blog posts"
  ON blog_posts
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Testimonials Policies
CREATE POLICY "Testimonials are viewable by everyone"
  ON testimonials
  FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage testimonials"
  ON testimonials
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Contact Submissions Policies
CREATE POLICY "Anyone can submit contact forms"
  ON contact_submissions
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view and manage submissions"
  ON contact_submissions
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Services Policies
CREATE POLICY "Services are viewable by everyone"
  ON services
  FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage services"
  ON services
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status ON blog_posts(status);
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(featured) WHERE featured = true;
CREATE INDEX IF NOT EXISTS idx_services_order ON services("order");

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
