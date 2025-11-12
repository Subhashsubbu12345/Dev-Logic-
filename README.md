# Dev Logic Info Tech Solution - Website

A modern, responsive website for Dev Logic Info Tech Solution built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🏠 **Home Page**: Hero section, company overview, services preview, and call-to-action
- 📖 **About Page**: Company story, mission, values, and why choose us
- 🛠️ **Services Page**: Detailed service cards for Web Development, Mobile Apps, AI Solutions, and Cloud Consulting
- 📧 **Contact Page**: Contact form with validation and success alerts
- 💬 **Chat Page**: Full-featured chatbot UI layout
- 🤖 **AI Chatbot Widget**: Floating chatbot widget available on all pages

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Structure**: `/src` directory with organized components and pages

## Project Structure

```
ai-it-website/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx          # About page
│   │   ├── chat/
│   │   │   └── page.tsx           # Chat page
│   │   ├── contact/
│   │   │   └── page.tsx           # Contact page
│   │   ├── services/
│   │   │   └── page.tsx           # Services page
│   │   ├── globals.css            # Global styles
│   │   ├── layout.tsx             # Root layout
│   │   └── page.tsx               # Home page
│   └── components/
│       ├── ChatbotWidget.tsx      # Floating chatbot widget
│       ├── Footer.tsx             # Footer component
│       └── Header.tsx             # Navigation header
├── public/                         # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd ai-it-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```
   or
   ```bash
   pnpm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

or

```bash
yarn dev
```

or

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

The page will automatically reload when you make changes to the code.

### Building for Production

Create an optimized production build:

```bash
npm run build
```

or

```bash
yarn build
```

or

```bash
pnpm build
```

### Starting Production Server

After building, start the production server:

```bash
npm start
```

or

```bash
yarn start
```

or

```bash
pnpm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Pages

- **Home** (`/`) - Landing page with hero section, about preview, services list, and CTA
- **About** (`/about`) - Detailed information about the company
- **Services** (`/services`) - Comprehensive list of services offered
- **Contact** (`/contact`) - Contact form and company information
- **Chat** (`/chat`) - Full-page chatbot interface

## Components

- **Header** - Responsive navigation bar with mobile menu
- **Footer** - Site footer with links and contact information
- **ChatbotWidget** - Floating AI chatbot widget (UI only, ready for AI integration)

## Customization

### Styling

The project uses Tailwind CSS. Modify `tailwind.config.ts` to customize the design system.

### Content

Update the content in each page file (`src/app/*/page.tsx`) to match your company's information.

### Chatbot Integration

The chatbot widget is currently UI-only. To integrate with an AI service:

1. Update `src/components/ChatbotWidget.tsx` and `src/app/chat/page.tsx`
2. Add API calls to your preferred AI service (OpenAI, Anthropic, etc.)
3. Handle authentication and API keys securely (use environment variables)

## Environment Variables

If you need to add API keys or other environment variables, create a `.env.local` file:

```env
NEXT_PUBLIC_API_KEY=your_api_key_here
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Dev Logic Info Tech Solution.

## Support

For questions or support, please contact: contact@devlogicinfo.com

