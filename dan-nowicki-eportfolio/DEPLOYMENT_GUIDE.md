# Dan Nowicki ePortfolio - Deployment & Management Guide

## Overview

This professional ePortfolio website showcases your Master of Land and Property Development degree from Texas A&M University, professional experience, and qualifications. The site is built with modern web technologies and can be deployed to multiple platforms.

## Website Structure

### Pages
- **Home** - Hero section, about preview, core competencies, call-to-action
- **About** - Detailed career journey, personal philosophy, values
- **Experience** - Professional history with achievements and skills
- **Education** - MLPD degree, coursework, certifications
- **Projects** - Portfolio of academic and professional work
- **Contact** - Contact information, availability, value proposition

### Design Features
- Warm organic aesthetic with Texas Hill Country-inspired colors
- Earth-toned palette (terracotta, sage green, warm sand, walnut)
- Responsive design for all devices
- Professional typography (Fraunces display, Inter body)
- Soft shadows and rounded corners
- High-quality custom imagery

## Deployment Options

### Option 1: Manus Built-in Hosting (Recommended - Easiest)

Manus provides free built-in hosting with custom domain support:

1. **Create a Checkpoint** (Required before publishing)
   - The developer will create a checkpoint for you
   - This saves the current version of your website

2. **Publish via Manus UI**
   - Click the "Publish" button in the Manus interface header
   - Your site will be live at: `https://[your-prefix].manus.space`

3. **Custom Domain** (Optional)
   - Go to Settings → Domains in the Manus UI
   - You can:
     - Modify the auto-generated subdomain prefix
     - Purchase a new domain directly within Manus
     - Bind an existing custom domain you own
   - Manus handles all DNS configuration automatically

4. **Manage Your Site**
   - Use the Preview panel to see live changes
   - Use the Code panel to download all files
   - Use the Dashboard to view analytics (UV/PV)
   - Use Settings to manage domains, visibility, and other options

### Option 2: GitHub Pages (Free, Good for Portfolio)

1. **Export Your Code**
   - In Manus UI, go to Settings → GitHub
   - Export code to a new GitHub repository
   - Select your GitHub account and enter repository name

2. **Enable GitHub Pages**
   - Go to your GitHub repository
   - Click Settings → Pages
   - Source: Deploy from a branch
   - Branch: Select `main` and `/docs` or `/root`
   - Click Save

3. **Build and Deploy**
   ```bash
   npm install
   npm run build
   # Copy the contents of dist/public to your GitHub Pages directory
   ```

4. **Access Your Site**
   - Your site will be available at: `https://[username].github.io/[repo-name]`
   - You can add a custom domain in GitHub Pages settings

### Option 3: Netlify (Free Tier Available)

1. **Sign up at netlify.com**

2. **Deploy from GitHub**
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `dist/public`

3. **Or Deploy via Drag & Drop**
   - Download all files from Manus (Code panel)
   - Run `npm install && npm run build` locally
   - Drag the `dist/public` folder to Netlify

4. **Custom Domain**
   - Add your custom domain in Netlify dashboard
   - Netlify provides free SSL certificates

### Option 4: Vercel (Free Tier Available)

1. **Sign up at vercel.com**

2. **Import from GitHub**
   - Import your GitHub repository
   - Vercel auto-detects the build settings
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist/public`

3. **Deploy**
   - Click Deploy
   - Your site will be live with a vercel.app domain
   - Add custom domain in project settings

### Option 5: Traditional Web Hosting

1. **Build the Site**
   ```bash
   npm install
   npm run build
   ```

2. **Upload Files**
   - Upload contents of `dist/public` folder to your web host
   - Use FTP, cPanel File Manager, or hosting provider's upload tool

3. **Configure Domain**
   - Point your domain to your hosting provider
   - Ensure all files are in the public_html or www directory

## Updating Your Website

### Via Manus (Easiest)

1. **Make Changes**
   - Chat with the AI assistant to request changes
   - Use the visual editor in Preview panel for direct edits
   - Changes are reflected in real-time

2. **Create New Checkpoint**
   - After making changes, create a new checkpoint
   - This saves the new version

3. **Publish Updates**
   - Click Publish button
   - Updates go live immediately

### Via Code Editor (For Developers)

1. **Download Files**
   - Use Code panel in Manus UI to download all files
   - Or clone from GitHub if you exported there

2. **Edit Locally**
   - Make changes to files in `client/src/` directory
   - Test locally with `npm run dev`

3. **Deploy Updates**
   - Commit and push to GitHub (triggers auto-deploy on Netlify/Vercel)
   - Or rebuild and upload to traditional hosting

## Customization Guide

### Updating Content

**Personal Information**
- Edit `client/src/components/Footer.tsx` for contact details
- Edit `client/src/pages/Contact.tsx` for contact page content

**About Section**
- Edit `client/src/pages/About.tsx` for career journey and values

**Experience**
- Edit `client/src/pages/Experience.tsx` to add/update positions

**Projects**
- Edit `client/src/pages/Projects.tsx` to add/update portfolio items

### Changing Colors

Edit `client/src/index.css` and modify the color values in the `:root` section:

```css
:root {
  --primary: oklch(0.58 0.12 35); /* Terracotta */
  --secondary: oklch(0.65 0.08 135); /* Sage green */
  --accent: oklch(0.85 0.04 75); /* Warm sand */
  /* etc. */
}
```

### Adding Images

1. **For Static Images**
   - Place images in `client/public/` directory
   - Reference as `/image-name.jpg` in your code

2. **For Dynamic Content**
   - Upload images to a CDN or image hosting service
   - Use the full URL in your code

### Adding Resume PDF

1. Place your resume PDF in `client/public/resume.pdf`
2. The download link in Contact page will work automatically

## Technical Details

### Technology Stack
- **Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Routing**: Wouter (client-side routing)
- **Build Tool**: Vite

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance
- Optimized images (WebP format)
- Lazy loading for images
- Minimal JavaScript bundle
- Fast page loads

## SEO Optimization

### Update Meta Tags

Edit `client/index.html` to add meta tags:

```html
<meta name="description" content="Dan Nowicki - Land & Property Development Professional with MLPD from Texas A&M University">
<meta name="keywords" content="land development, real estate, Texas A&M, MLPD, land acquisition">
<meta property="og:title" content="Dan Nowicki - Land Development Professional">
<meta property="og:description" content="Professional portfolio showcasing land acquisition and development expertise">
```

### Add Google Analytics (Optional)

The site already includes analytics tracking via Manus. For Google Analytics:

1. Get your GA tracking ID
2. Add the GA script to `client/index.html`

## Maintenance

### Regular Updates
- Update project portfolio as you complete new work
- Add new certifications or achievements
- Refresh testimonials or case studies
- Keep contact information current

### Backup
- Manus automatically maintains version history via checkpoints
- If using GitHub, your code is automatically backed up
- For traditional hosting, download backups regularly

## Support & Help

### Manus Support
- Use the chat interface to request changes
- Visit https://help.manus.im for technical support
- Documentation: https://docs.manus.im

### Common Issues

**Images Not Loading**
- Ensure image URLs are complete and accessible
- Check that images are in the correct directory
- Verify file extensions match references

**Styling Issues**
- Clear browser cache
- Check that Tailwind classes are spelled correctly
- Verify custom CSS doesn't conflict

**Deployment Issues**
- Ensure build completes without errors
- Check that all dependencies are installed
- Verify environment variables if needed

## Next Steps

1. **Review the Website**
   - Click "View" in the Manus interface to see your live site
   - Test all pages and links
   - Check mobile responsiveness

2. **Make Any Adjustments**
   - Request changes via chat
   - Use visual editor for quick tweaks

3. **Create Checkpoint & Publish**
   - Save your final version
   - Publish to make it live

4. **Share Your Portfolio**
   - Add the URL to your resume
   - Update LinkedIn profile
   - Include in job applications
   - Share with your network

## Contact for Updates

If you need to make updates or changes to the website in the future, you can:
- Use the Manus chat interface
- Edit files directly if you have development experience
- Hire a developer to make changes (all code is standard React/TypeScript)

---

**Congratulations on your new professional ePortfolio!** This website showcases your expertise and positions you effectively for land development opportunities.
