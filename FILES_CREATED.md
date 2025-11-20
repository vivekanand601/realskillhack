# Files Created for Nodemailer Email System

## Directory Structure

```
realskillhackathon/
├── .env.local                          ← UPDATE: Add your Gmail App Password
├── lib/
│   └── email.ts                        ← Email sending logic (3 functions)
├── app/
│   ├── api/
│   │   └── send-email/
│   │       └── route.ts                ← API endpoint for sending emails
│   └── page.tsx                        ← UPDATED: Form handlers integrated
└── NODEMAILER_SETUP.md                 ← Setup instructions
```

## File Summary

### 1. `.env.local` (Configuration)
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=Info@realskill.in
SMTP_PASS=your_app_password_here     ← UPDATE THIS!
FROM_EMAIL=Info@realskill.in
FROM_NAME=RealSkill Hackathon
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 2. `/lib/email.ts` (Email Logic)
Contains:
- `sendRegistrationConfirmation()` - Sends to participants
- `sendVolunteerConfirmation()` - Sends to volunteers  
- `sendPartnerConfirmation()` - Sends to partners
- Nodemailer transporter setup

### 3. `/app/api/send-email/route.ts` (API Endpoint)
- POST endpoint at `/api/send-email`
- Routes based on `type` (registration/volunteer/partner)
- Returns `{ message, messageId }` on success
- Returns `{ error }` on failure

### 4. `/app/page.tsx` (Updated)
- `handleSubmit()` - Registration form handler
- `handleVolunteerSubmit()` - Volunteer form handler
- `handlePartnerSubmit()` - Partner form handler
- All send emails via API

## Next Steps

1. Run: `npm install --save-dev @types/nodemailer`
2. Get Gmail App Password from Google Account Security
3. Update SMTP_PASS in `.env.local`
4. Run: `npm run dev`
5. Test by submitting a form
6. Check console for email logs

See `NODEMAILER_SETUP.md` for detailed instructions.
