# Pair App - Waitlist Landing Page

A high-converting waitlist landing page for Pair, a coding companion app.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- Supabase (ready for configuration)
- Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (create `.env.local`):
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Supabase Setup

Create a table named `waitlist` with the following structure:
- `id` (uuid, primary key)
- `email` (text, unique)
- `created_at` (timestamp, default: now())
- `status` (text, default: 'pending')

## Design System

- **Primary Color**: #4F8CFF (Soft Blue)
- **Secondary Color**: #4CAF91 (Muted Green)
- **Background**: #0F1115 (Charcoal)
- **Text**: #EAEAEA (Off-white)
- **Border Radius**: 6-8px (sharp with slight rounding)





