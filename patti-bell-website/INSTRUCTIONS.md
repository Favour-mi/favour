# Patti Bell Website - Quick Start Guide

## 🎉 Your website is ready!

The website has been successfully built and is ready to use.

## 📁 Project Location

The website is located in: `/vercel/sandbox/patti-bell-website/`

## 🚀 How to Run the Website

### Development Mode (for making changes)

```bash
cd patti-bell-website
npm run dev
```

Then open http://localhost:3000 in your browser.

### Production Mode (optimized for deployment)

```bash
cd patti-bell-website
npm run build
npm start
```

## 📧 Setting Up Email Functionality

The contact form is ready, but you need to configure email sending:

1. Choose an email service:
   - **Resend** (recommended, easy to use)
   - SendGrid
   - Nodemailer with Gmail/SMTP
   - AWS SES

2. Install the package (example with Resend):
```bash
npm install resend
```

3. Update `/app/api/contact/route.ts` with your email service code
4. Add your API key to environment variables

## 🖼️ Customizing Images

The website currently uses placeholder images from Unsplash. To add your own:

1. Add your images to the `public/images/` folder
2. Update the image paths in `components/Gallery.tsx`
3. Replace the URLs with `/images/your-image-name.jpg`

## 🎨 Customizing Content

- **Colors**: Edit `tailwind.config.ts` to change the primary color scheme
- **Text**: Update the content in each component file in the `components/` folder
- **Contact Info**: Update phone numbers and email in `components/Contact.tsx` and `components/Footer.tsx`

## 📱 Website Sections

1. **Hero** - Eye-catching introduction with call-to-action buttons
2. **About** - Information about Patti Bell's mission
3. **Services** - Details about farming, cattle, poultry, and piggery
4. **Gallery** - Photo showcase of your work
5. **Contact** - Contact form and information
6. **Footer** - Quick links and contact details

## 🌐 Deploying to the Internet

### Option 1: Vercel (Easiest, Free)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

### Option 2: Netlify

1. Push your code to GitHub
2. Go to https://netlify.com
3. Click "Add new site"
4. Connect your repository
5. Deploy!

## 📞 Contact Information in the Website

- **Location**: Buwalura-Kiwawu Mityana Road, Uganda
- **Phone 1**: +256 782 325 924
- **Phone 2**: +256 702 941 284
- **Email**: info@pattibell.org

## 🛠️ Need Help?

- Check the README.md file for detailed documentation
- Visit https://nextjs.org/docs for Next.js documentation
- Visit https://tailwindcss.com/docs for Tailwind CSS documentation

## ✅ What's Included

✓ Fully responsive design (works on mobile, tablet, desktop)
✓ Modern, professional appearance
✓ Contact form with validation
✓ Image gallery
✓ SEO optimized
✓ Fast loading times
✓ Accessible design

Enjoy your new website! 🎊
