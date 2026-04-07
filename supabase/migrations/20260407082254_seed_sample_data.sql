/*
  # Sample Data for Architecture Firm Website

  ## Overview
  Inserts sample projects, blog posts, testimonials, and services to demonstrate the website functionality.

  ## Data Inserted
  - 6 Featured Projects (2 Residential, 2 Commercial, 1 Interior, 1 Landscape)
  - 4 Blog Posts
  - 6 Testimonials
  - 4 Services

  ## Notes
  - All content is sample/demo content
  - Images use Unsplash URLs
  - Data is marked as published to be visible on the public site
*/

-- Insert Sample Projects
INSERT INTO projects (title, slug, category, description, location, area, year, featured, cover_image, images, status) VALUES
(
  'Modern Villa in Gulshan',
  'modern-villa-gulshan',
  'Residential',
  'A stunning contemporary villa featuring clean lines, large glass windows, and sustainable design elements. This 5-bedroom residence seamlessly blends indoor and outdoor living spaces.',
  'Gulshan, Dhaka',
  '4,500 sq ft',
  2023,
  true,
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075',
  '["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070", "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=2070"]'::jsonb,
  'published'
),
(
  'Luxury Apartment in Banani',
  'luxury-apartment-banani',
  'Residential',
  'An elegant 3-bedroom apartment showcasing minimalist design philosophy with premium finishes and smart home integration throughout.',
  'Banani, Dhaka',
  '2,800 sq ft',
  2024,
  true,
  'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?q=80&w=2070',
  '["https://images.unsplash.com/photo-1600566753051-f0ba00edc9d4?q=80&w=2070", "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070"]'::jsonb,
  'published'
),
(
  'Corporate Office Building',
  'corporate-office-building',
  'Commercial',
  'A state-of-the-art 8-story commercial complex designed for maximum efficiency and employee wellbeing, featuring green terraces and collaborative workspaces.',
  'Motijheel, Dhaka',
  '45,000 sq ft',
  2023,
  true,
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070',
  '["https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069", "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069"]'::jsonb,
  'published'
),
(
  'Boutique Hotel & Restaurant',
  'boutique-hotel-restaurant',
  'Commercial',
  'A charming boutique hotel with an integrated fine dining restaurant, blending traditional Bengali aesthetics with modern luxury.',
  'Dhanmondi, Dhaka',
  '12,000 sq ft',
  2024,
  true,
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070',
  '["https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070", "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2070"]'::jsonb,
  'published'
),
(
  'Contemporary Penthouse Interior',
  'contemporary-penthouse-interior',
  'Interior',
  'A sophisticated interior design project transforming a penthouse into a modern sanctuary with custom furniture, art curation, and luxurious materials.',
  'Baridhara, Dhaka',
  '3,200 sq ft',
  2024,
  true,
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074',
  '["https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=2074", "https://images.unsplash.com/photo-1615529328331-f8917597711f?q=80&w=2070"]'::jsonb,
  'published'
),
(
  'Tropical Garden Residence',
  'tropical-garden-residence',
  'Landscape',
  'An extensive landscape design creating a private tropical oasis with native plants, water features, and sustainable irrigation systems.',
  'Uttara, Dhaka',
  '8,000 sq ft',
  2023,
  true,
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2071',
  '["https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2070", "https://images.unsplash.com/photo-1600298881974-6be191ceeda1?q=80&w=2070"]'::jsonb,
  'published'
);

-- Insert Sample Blog Posts
INSERT INTO blog_posts (title, slug, excerpt, content, cover_image, author, status) VALUES
(
  'The Future of Sustainable Architecture in Bangladesh',
  'future-sustainable-architecture-bangladesh',
  'Exploring how sustainable design principles are shaping the future of architecture in Dhaka and beyond.',
  'Sustainable architecture is no longer just a trend—it''s a necessity. In Bangladesh, where climate change poses significant challenges, architects are embracing green building practices like never before.\n\nFrom solar panels to rainwater harvesting systems, modern buildings in Dhaka are incorporating eco-friendly technologies that reduce environmental impact while lowering operational costs.\n\nOur recent projects demonstrate how sustainable design can be both beautiful and functional, proving that environmental responsibility and aesthetic excellence can coexist harmoniously.',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069',
  'Ahmed Rahman',
  'published'
),
(
  'Minimalist Interior Design: Less is More',
  'minimalist-interior-design-less-is-more',
  'Discover how minimalist design principles create calm, functional spaces in urban Dhaka homes.',
  'Minimalism in interior design is about creating spaces that breathe. In the bustling environment of Dhaka, a minimalist home offers a sanctuary of calm and order.\n\nThe key principles include clean lines, neutral color palettes, and purposeful furniture selection. Every piece should serve a function while contributing to the overall aesthetic.\n\nWe''ve found that Bangladeshi clients increasingly appreciate the tranquility and sophistication that minimalist design brings to their living spaces.',
  'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=2074',
  'Fatima Hassan',
  'published'
),
(
  'Integrating Traditional Bengali Elements in Modern Architecture',
  'traditional-bengali-modern-architecture',
  'How contemporary architects are honoring cultural heritage while embracing modern design.',
  'Bangladesh has a rich architectural heritage that deserves celebration in contemporary design. From the intricate patterns of traditional Bengali homes to the courtyard-centric layouts, there''s much to learn from our architectural past.\n\nOur approach involves reinterpreting these traditional elements through a modern lens—using local materials like terracotta and incorporating natural ventilation strategies that our ancestors perfected centuries ago.\n\nThe result is architecture that feels both contemporary and deeply rooted in Bengali culture.',
  'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070',
  'Kamal Hossain',
  'published'
),
(
  'Smart Homes: Technology Meets Design',
  'smart-homes-technology-meets-design',
  'Exploring the integration of smart home technology in modern Dhaka residences.',
  'Smart home technology is revolutionizing how we interact with our living spaces. From voice-activated lighting to automated climate control, technology is making homes more comfortable and efficient.\n\nIn our recent projects, we''ve integrated smart systems that learn from residents'' habits, adjusting everything from temperature to security based on daily routines.\n\nThe key is seamless integration—technology should enhance, not dominate, the design aesthetic.',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2071',
  'Nadia Islam',
  'published'
);

-- Insert Sample Testimonials
INSERT INTO testimonials (client_name, client_role, content, avatar, rating, featured) VALUES
(
  'Raihan Ahmed',
  'CEO, TechCorp Bangladesh',
  'ARCHSPACE transformed our office space into a modern, inspiring workplace. Their attention to detail and understanding of our company culture was exceptional. The team delivered beyond our expectations.',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  5,
  true
),
(
  'Samira Khan',
  'Homeowner',
  'Working with ARCHSPACE on our dream home was an absolute pleasure. They listened to our vision and brought it to life with creativity and professionalism. Our home is now a perfect blend of beauty and functionality.',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  5,
  true
),
(
  'Dr. Mahmud Hassan',
  'Medical Professional',
  'The interior design for my clinic exceeded all expectations. ARCHSPACE created a space that puts patients at ease while maintaining a professional atmosphere. Highly recommended!',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
  5,
  true
),
(
  'Nusrat Jahan',
  'Restaurant Owner',
  'ARCHSPACE designed our restaurant with such elegance and attention to the customer experience. The space has become a destination in itself. Their work directly contributed to our success.',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
  5,
  true
),
(
  'Imran Malik',
  'Property Developer',
  'As a developer, I''ve worked with many architecture firms. ARCHSPACE stands out for their innovative designs, timely delivery, and excellent project management. True professionals.',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  5,
  true
),
(
  'Anika Rahman',
  'Boutique Owner',
  'The team at ARCHSPACE created a stunning retail space that perfectly reflects our brand identity. Customer feedback has been overwhelmingly positive. Worth every penny!',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
  5,
  true
);

-- Insert Sample Services
INSERT INTO services (title, slug, description, icon, "order") VALUES
(
  'Architecture',
  'architecture',
  'Comprehensive architectural design services from concept to completion, including residential, commercial, and institutional projects.',
  'building',
  1
),
(
  'Interior Design',
  'interior-design',
  'Transform your spaces with expert interior design solutions that blend aesthetics with functionality.',
  'home',
  2
),
(
  'Landscape Design',
  'landscape-design',
  'Create beautiful outdoor environments that complement your architecture and enhance your property value.',
  'tree',
  3
),
(
  'Consultation',
  'consultation',
  'Expert architectural and design consultation services to guide your project from initial concept to successful completion.',
  'lightbulb',
  4
);
