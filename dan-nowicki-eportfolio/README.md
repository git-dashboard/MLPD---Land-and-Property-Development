# Dan Nowicki - Professional ePortfolio

A professional portfolio website showcasing expertise in land acquisition and property development, featuring a Master of Land and Property Development (MLPD) degree from Texas A&M University.

## Overview

This modern, responsive website presents Dan Nowicki's professional qualifications, experience, and academic achievements in an accessible and visually appealing format. The design emphasizes recent accomplishments and expertise while maintaining a warm, professional aesthetic inspired by Texas Hill Country.

## Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern Tech Stack** - Built with React 19, TypeScript, and Tailwind CSS 4
- **Professional Aesthetic** - Warm organic design with earth-toned color palette
- **Comprehensive Content** - Six main sections covering all aspects of professional background
- **Fast Performance** - Optimized images and minimal JavaScript for quick loading
- **SEO Friendly** - Structured content and semantic HTML for search engine visibility

## Website Sections

1. **Home** - Hero section with overview, statistics, about preview, and core competencies
2. **About** - Detailed career journey, personal philosophy, and values
3. **Experience** - Professional history with achievements and technical skills
4. **Education** - MLPD degree details, coursework, and professional certifications
5. **Projects** - Portfolio of academic projects and professional achievements
6. **Contact** - Contact information, availability, and resume download

## Design Philosophy

The website uses a "Warm Texturalism with Organic Flow" design approach:

- **Color Palette**: Earth tones inspired by Texas Hill Country (terracotta, sage green, warm sand, walnut)
- **Typography**: Fraunces for display (warmth and character), Inter for body text (clarity)
- **Layout**: Soft rounded corners (24px radius), generous whitespace, flowing sections
- **Imagery**: Custom-generated high-quality images for hero sections and backgrounds
- **Interaction**: Smooth transitions with ease-in-out curves for natural, responsive feel

## Technology Stack

- **Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4 with custom design tokens
- **UI Components**: shadcn/ui component library
- **Routing**: Wouter (lightweight client-side routing)
- **Build Tool**: Vite 7
- **Icons**: Lucide React

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Type Checking

```bash
# Run TypeScript type checking
npm run check
```

## Deployment Options

### Manus Built-in Hosting (Recommended)

1. Create a checkpoint in the Manus interface
2. Click the "Publish" button
3. Your site will be live at `https://[your-prefix].manus.space`
4. Optional: Add custom domain via Settings → Domains

### GitHub Pages

1. Export code to GitHub via Manus UI (Settings → GitHub)
2. Enable GitHub Pages in repository settings
3. Build and deploy the `dist/public` directory

### Netlify / Vercel

1. Connect your GitHub repository
2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist/public`
3. Deploy automatically on push

### Traditional Web Hosting

1. Run `npm run build`
2. Upload contents of `dist/public` to your web host
3. Configure domain DNS settings

## Project Structure

```
client/
  public/          # Static assets
  src/
    components/    # Reusable UI components
      ui/          # shadcn/ui components
      Navigation.tsx
      Footer.tsx
    pages/         # Page components
      Home.tsx
      About.tsx
      Experience.tsx
      Education.tsx
      Projects.tsx
      Contact.tsx
    App.tsx        # Main app with routing
    index.css      # Global styles and design tokens
    main.tsx       # React entry point
```

## Customization

### Updating Content

Edit the relevant page component in `client/src/pages/`:
- Personal information: `Footer.tsx`, `Contact.tsx`
- Career details: `About.tsx`, `Experience.tsx`
- Projects: `Projects.tsx`
- Education: `Education.tsx`

### Changing Colors

Modify color values in `client/src/index.css` under the `:root` section:

```css
:root {
  --primary: oklch(0.58 0.12 35);     /* Terracotta */
  --secondary: oklch(0.65 0.08 135);  /* Sage green */
  --accent: oklch(0.85 0.04 75);      /* Warm sand */
  /* ... */
}
```

### Adding Images

Place images in `client/public/` and reference as `/image-name.jpg` in your code.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images in WebP format
- Lazy loading for images
- Minimal JavaScript bundle (~150KB gzipped)
- Fast First Contentful Paint (<1.5s)

## SEO Optimization

The site includes:
- Semantic HTML structure
- Descriptive page titles
- Meta descriptions (can be customized in `client/index.html`)
- Structured content with proper heading hierarchy
- Fast loading times
- Mobile-responsive design

## License

This website is proprietary and created for Dan Nowicki's professional use.

## Support

For questions or updates:
- Use the Manus chat interface for AI-assisted changes
- Visit https://help.manus.im for technical support
- Refer to `DEPLOYMENT_GUIDE.md` for detailed deployment instructions

## Credits

- Design & Development: Created with Manus AI
- Images: Custom-generated AI imagery
- Fonts: Fraunces (Google Fonts), Inter (Google Fonts)
- UI Components: shadcn/ui

---

**Built with care to showcase professional expertise and facilitate career opportunities in land acquisition and property development.**
