# Nodemailer Email Setup

## ✅ Files Created

1. **`.env.local`** - Environment variables (update SMTP_PASS)
2. **`/lib/email.ts`** - Email sending logic with 3 functions
3. **`/app/api/send-email/route.ts`** - API endpoint 
4. **`/app/page.tsx`** - Updated with email integration

## 🔧 Setup Steps

### 1. Install Types
```bash
npm install --save-dev @types/nodemailer
```

### 2. Get Gmail App Password
1. Go to: https://myaccount.google.com/security
2. Enable 2-Factor Authentication
3. Find "App passwords"
4. Select "Mail" and "Windows Computer"
5. Generate and copy the 16-character password

### 3. Update `.env.local`
Replace `your_app_password_here` with your 16-character password:
```
SMTP_PASS=your_16_character_app_password
```

### 4. Test
```bash
npm run dev
```

Submit a form and check console for email logs.

## 📧 Email Flows

- **Registration** → `/api/send-email` with `type: "registration"`
- **Volunteer** → `/api/send-email` with `type: "volunteer"`
- **Partner** → `/api/send-email` with `type: "partner"`

All forms automatically send confirmation emails on submit.

## 🔍 Console Logs

Success:
```
✓ Registration email sent: <messageId>
```

Error:
```
✗ Email error: <error message>
```

Done! Your email system is ready to use.
