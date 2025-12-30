# Next.js Google Authentication Application

A Next.js 15 application with Google OAuth authentication, user profile display, and logout functionality.

## Overview

This application implements a complete authentication system using Google OAuth. It includes:

- **Authentication**: Google sign-in integration using NextAuth.js v5 (Auth.js)
- **Protected Routes**: Middleware-based route protection for authenticated pages
- **User Profile**: Displays authenticated user's name, email, and profile image
- **Logout**: Secure session termination functionality
- **API Routes**: RESTful endpoint for fetching authenticated user data
- **Testing**: Comprehensive component tests using Jest and React Testing Library
- **TypeScript**: Full type safety throughout the application
- **Modern UI**: Clean, responsive design with Tailwind CSS

**Note**: The Google OAuth configuration is set up for **localhost development only**. The authorized redirect URI is configured as `http://localhost:3000/api/auth/callback/google`. For production deployment, you'll need to add your production domain to the Google Cloud Console OAuth credentials.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - The `.env.local` file is provided with the project
   - It contains the following variables (already configured):
     ```env
     NEXTAUTH_URL=http://localhost:3000
     NEXTAUTH_SECRET=your-generated-secret
     GOOGLE_CLIENT_ID=your-google-client-id
     GOOGLE_CLIENT_SECRET=your-google-client-secret
     ```
   - **Note**: The file is already set up for localhost development. No additional configuration needed.

3. **Google OAuth Configuration:**
   - The `.env.local` file already contains the Google OAuth credentials
   - The configuration is set up for localhost: `http://localhost:3000/api/auth/callback/google`
   - No additional Google Cloud Console setup is required for local development

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Features

- ✅ Google OAuth authentication using NextAuth.js v5
- ✅ Protected profile page displaying user information
- ✅ Logout functionality
- ✅ TypeScript support
- ✅ API routes for user data
- ✅ Component tests with Jest and React Testing Library
- ✅ Modern UI with Tailwind CSS

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Google Cloud Console account (for OAuth credentials)

## Detailed Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Google OAuth

**Important**: This configuration is set up for **localhost development only**. The redirect URI `http://localhost:3000/api/auth/callback/google` is configured in the codebase. For production, you must add your production domain to Google Cloud Console.

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. Select **Web application** as the application type
6. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (required for development)
   - **For production**: Add your production URL (e.g., `https://yourdomain.com/api/auth/callback/google`)
7. Copy the **Client ID** and **Client Secret**

### 3. Environment Variables

The `.env.local` file is provided with the project and contains all necessary environment variables pre-configured for localhost development. No additional setup is required.

If you need to verify or modify the values, the file contains:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here-generate-a-random-string
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   ```

   **Important**: Generate a secure random string for `NEXTAUTH_SECRET`. You can use:
   ```bash
   openssl rand -base64 32
   ```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
Interviu_next/
├── app/
│   ├── (auth)/
│   │   └── login/          # Login page
│   ├── (protected)/
│   │   └── profile/        # Protected profile page
│   ├── api/
│   │   ├── auth/          # NextAuth.js API routes
│   │   └── user/          # User data API endpoint
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (redirects)
│   └── globals.css        # Global styles
├── components/
│   ├── auth/              # Authentication components
│   └── profile/           # Profile components
├── lib/
│   └── auth.ts            # NextAuth.js configuration
├── middleware.ts          # Route protection middleware
├── types/
│   └── next-auth.d.ts     # TypeScript type definitions
└── __tests__/             # Test files
```

## Usage

### Authentication Flow

1. Visit the application - you'll be redirected to `/login`
2. Click "Sign in with Google"
3. Complete Google OAuth flow
4. You'll be redirected to `/profile` showing your user information
5. Click "Logout" to sign out

### API Routes

#### GET `/api/user`

Returns the current authenticated user's information.

**Response** (authenticated):
```json
{
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "image": "https://..."
  }
}
```

**Response** (unauthenticated):
```json
{
  "error": "Unauthorized"
}
```

## Testing

Run tests with:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Building for Production

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXTAUTH_URL` | The canonical URL of your site | Yes |
| `NEXTAUTH_SECRET` | Secret used to encrypt JWT tokens | Yes |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID | Yes |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret | Yes |

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Authentication**: NextAuth.js v5 (Auth.js)
- **Styling**: Tailwind CSS
- **Testing**: Jest, React Testing Library
- **Package Manager**: npm

## Troubleshooting

### "Invalid credentials" error

- Verify your Google OAuth credentials are correct in `.env.local`
- Ensure the redirect URI in Google Console matches your `NEXTAUTH_URL`
- **For localhost**: Make sure the redirect URI is exactly `http://localhost:3000/api/auth/callback/google`

### "NEXTAUTH_SECRET is missing" error

- Make sure `.env.local` exists and contains `NEXTAUTH_SECRET`
- Restart the development server after adding environment variables

### Redirect loop

- Check that `NEXTAUTH_URL` matches your actual application URL
- Verify middleware configuration is correct

## License

This project is created for interview purposes.

