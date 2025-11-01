# Patti Bell - Empowering Women Through Farming

A modern, responsive website for Patti Bell organization, dedicated to empowering women through sustainable agriculture in Uganda.

## About Patti Bell

Patti Bell is an organization focused on empowering women through:
- Sustainable farming practices
- Cattle grazing and management
- Poultry farming
- Piggery operations

**Location:** Buwalura-Kiwawu Mityana Road, Uganda

**Contact:**
- Phone: +256 782 325 924
- Phone: +256 702 941 284
- Email: info@pattibell.org

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- 📱 Mobile-friendly navigation
- 🖼️ Beautiful image gallery
- 📧 Contact form for customer inquiries
- ♿ Accessible and SEO-optimized
- ⚡ Built with Next.js 15 for optimal performance

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Images:** Next.js Image Optimization
- **Fonts:** Google Fonts (Inter)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd patti-bell-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
patti-bell-website/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts       # Contact form API endpoint
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── components/
│   ├── Header.tsx             # Navigation header
│   ├── Hero.tsx               # Hero section
│   ├── About.tsx              # About section
│   ├── Services.tsx           # Services section
│   ├── Gallery.tsx            # Image gallery
│   ├── Contact.tsx            # Contact form
│   └── Footer.tsx             # Footer
├── public/
│   └── images/                # Static images
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
```

## Customization

### Adding Your Own Images

Replace the Unsplash placeholder images in `components/Gallery.tsx` with your own images:

1. Add your images to the `public/images/` directory
2. Update the `src` paths in the Gallery component
3. Update the `alt` text to describe your images

### Email Integration

To enable email functionality for the contact form:

1. Choose an email service (SendGrid, Nodemailer, AWS SES, Resend, etc.)
2. Install the necessary package
3. Update `app/api/contact/route.ts` with your email service configuration
4. Add environment variables for API keys

Example with Resend:
```bash
npm install resend
```

Update the API route to send emails to your organization's email address.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

### Other Platforms

This Next.js application can be deployed to any platform that supports Node.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway
- Render

## License

Copyright © 2025 Patti Bell. All rights reserved.

## Support

For questions or support, please contact:
- Email: info@pattibell.org
- Phone: +256 782 325 924 or +256 702 941 284
