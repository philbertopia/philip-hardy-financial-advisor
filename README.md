# Philip Hardy - Financial Advisor Website

Professional Next.js website for Philip Hardy, Financial Advisor at Northwestern Mutual, serving the Hudson Valley River region.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  ├── components/     # React components
  ├── layout.tsx     # Root layout
  ├── page.tsx       # Home page
  └── globals.css    # Global styles
```

## Customization

- Update contact information in `app/components/Contact.tsx`
- Replace email and phone number with your actual contact details
- Add your photo if desired
- Customize colors in `tailwind.config.js` if needed

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy automatically

### Other Platforms
```bash
npm run build
npm start
```

## Next Steps

- Set up form submission (connect to email service or API)
- Add Google Analytics
- Add SEO metadata
- Optimize images if adding photos
- Set up custom domain
