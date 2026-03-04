# 📅 SocialCal — AI-Powered Social Media Content Calendar

A lightweight SaaS web application that allows creators and small businesses to plan, schedule, and analyze social media content — with AI-powered image generation built in.

---

## Architecture
```
┌─────────────────────────────────────────┐
│           Next.js 14 (App Router)        │
│                                          │
│  ┌─────────────┐    ┌─────────────────┐  │
│  │   Frontend  │    │    Backend API  │  │
│  │  (React UI) │    │  (API Routes)   │  │
│  └─────────────┘    └─────────────────┘  │
│          │                  │            │
│          └────────┬─────────┘            │
│                   │                      │
│            ┌──────▼──────┐               │
│            │    Prisma   │               │
│            │    (ORM)    │               │
│            └──────┬──────┘               │
└───────────────────┼─────────────────────┘
                    │
         ┌──────────▼──────────┐
         │  Supabase PostgreSQL │
         │  (Cloud Database)    │
         └─────────────────────┘
```

**Key architectural decisions:**
- **Next.js App Router** — single framework for frontend and backend, no separate server needed
- **Prisma ORM** — type-safe database access, easy migrations
- **Supabase** — managed PostgreSQL, no DevOps needed
- **NextAuth.js** — secure session management with JWT tokens
- **Hugging Face** — free AI image generation using Stable Diffusion XL

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js v18+
- A [Supabase](https://supabase.com) account (free)
- A [Hugging Face](https://huggingface.co) account (free)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/social-calendar.git
cd social-calendar
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://postgres.xxxx:PASSWORD@aws-x-region.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.xxxx:PASSWORD@aws-x-region.pooler.supabase.com:5432/postgres"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
HUGGINGFACE_API_KEY="hf_your_token_here"
```

### 4. Set up the database
```bash
npx prisma generate
npx prisma db push
```

### 5. Run the development server
```bash
npm run dev
```

Visit **http://localhost:3000** to see the app!

---

## 🤖 How AI Integration Works

We use **Hugging Face's Inference API** with the `stabilityai/stable-diffusion-xl-base-1.0` model.

**Flow:**
1. User types a text prompt in the post modal (e.g. "a sunset over a city skyline")
2. Frontend sends the prompt to our `/api/generate-image` endpoint
3. Backend calls Hugging Face's router API with the prompt
4. Hugging Face returns the image as binary data
5. We convert it to a base64 string and send it back to the frontend
6. The image is displayed in the modal and saved to the post

**Why Hugging Face?**
- Completely free tier available
- High quality images using Stable Diffusion XL
- No credit card required

---

## ✨ Features

- 🔐 **Authentication** — Email/password signup and login with secure JWT sessions
- 📅 **Content Calendar** — Visual monthly/weekly calendar with clickable dates
- ✍️ **Post Management** — Create, edit, and delete posts with platform, caption, status, hashtags
- 🤖 **AI Image Generation** — Generate images from text prompts using Stable Diffusion XL
- ⏰ **Auto Publishing** — Posts automatically move to "Published" when scheduled time passes
- 📊 **Analytics Dashboard** — Track impressions, likes, comments, clicks and engagement rate
- 🏆 **Best Post Detection** — Automatically identifies your best performing post
- 👤 **Multi-tenant** — Every user sees only their own data

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Auth | NextAuth.js |
| AI | Hugging Face (Stable Diffusion XL) |
| Calendar | react-big-calendar |

---

## 🔮 What I Would Improve With More Time

1. **Real social media integration** — Connect to Twitter/X, LinkedIn, and Instagram APIs to actually publish posts
2. **Better analytics** — Add charts and graphs using Recharts to visualize performance over time
3. **Media library** — Store generated images permanently using Supabase Storage instead of temporary URLs
4. **Post preview** — Show how the post will look on each platform before publishing
5. **Team collaboration** — Allow multiple users to share a workspace
6. **Email notifications** — Notify users when posts are published
7. **Recurring posts** — Allow users to schedule repeating posts
8. **Better mobile UI** — Optimize the calendar for mobile devices