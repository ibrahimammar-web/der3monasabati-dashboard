# Der3Monasabati Dashboard - Saudi Arabia

Mobile-first RTL admin dashboard for custom gift & souvenir shop.

## Setup Instructions

### 1. Install Dependencies

npm install

### 2. Setup Supabase

1. Create a Supabase project at https://supabase.com
2. Copy your project URL and anon key
3. Run the migration:
   - Go to SQL Editor in Supabase dashboard
   - Paste contents of `/supabase/migrations/001_init_schema.sql`
   - Execute

### 3. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

MOYASAR_API_KEY=your_moyasar_key
PAYMENT_WEBHOOK_SECRET=your_webhook_secret

NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=966501234567

### 4. Create First User

1. Go to Supabase Authentication
2. Create a user manually
3. Add user profile in SQL Editor:

INSERT INTO public.users (id, role, full_name, phone)
VALUES ('user-id-from-auth', 'owner', 'Your Name', '+966501234567');

### 5. Run Development Server

npm run dev

Open http://localhost:3000

### 6. Landing Page Integration

Add to your landing page HTML:

<script>
// Form submit
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault()
  
  await fetch('http://localhost:3000/api/webhooks/lead', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Webhook-Token': 'your-secret-token'
    },
    body: JSON.stringify({
      customer_name: document.getElementById('name').value,
      phone: document.getElementById('phone').value,
      email: document.getElementById('email').value,
      product_interest: document.getElementById('product').value,
      message: document.getElementById('message').value,
      utm_source: new URLSearchParams(window.location.search).get('utm_source'),
      utm_medium: 'form',
      landing_page_url: window.location.href
    })
  })
})
</script>

## Deployment

### Option 1: Vercel (Recommended)

1. Push code to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

### Option 2: VPS

1. Build: npm run build
2. Start: npm start
3. Use PM2 for process management
4. Setup Nginx reverse proxy

## Features

✅ Leads management with status tracking
✅ Orders pipeline (Kanban)
✅ Payment link generation (Moyasar ready)
✅ WhatsApp integration buttons
✅ Arabic RTL interface
✅ Mobile-first responsive design
✅ Real-time with Supabase
✅ Row Level Security enabled

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Supabase (PostgreSQL + Auth)
- shadcn/ui components

## Support

For issues or questions, contact [your-email]
