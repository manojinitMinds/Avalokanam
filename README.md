# Avalokanam — Therapy & Mental Wellness Platform

A modern, calming therapy and mental wellness website built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Homepage** — Hero, About Therapist, Services, Testimonials, FAQ, Contact
- **Session Booking** — Calendar-based booking with available time slots
- **Client Intake Form** — Detailed intake submission workflow
- **Message Therapist** — Contact form for pre-booking questions
- **Reflective Space** — Therapist letters and client journaling with tabs
- **Resource Center** — Articles, videos, guides, and follow-up materials
- **Afyana** — Comic-style emotional learning stories for children
- **Therapist Dashboard** — Approve/reject bookings & intakes, view messages & emails
- **Client Dashboard** — Access to resources, reflective space, and booking
- **Email Notifications** — Consent forms, payment links, confirmations (mock system)
- **Payment Flow** — Payment link generation and confirmation workflow

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo Credentials

**Therapist Dashboard:**
- Email: `dr.sarah@avalokanam.com`
- Password: `therapist123`

Client credentials are auto-generated when a booking/intake is approved.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Framer Motion
- File-based JSON storage (demo)

## Project Structure

```
src/
├── app/                  # Pages and API routes
├── components/           # UI and section components
├── lib/                  # Types, store, utilities, data
data/                     # JSON persistence (auto-created)
```

## Design

Calming palette: beige, warm white, soft lavender, sage green, muted blue.
Typography: Cormorant Garamond (headings) + DM Sans (body).

## Production Notes

For production deployment, replace the file-based store with a database (PostgreSQL/MongoDB), integrate a real email service (SendGrid/Resend), and add Stripe for payments.
