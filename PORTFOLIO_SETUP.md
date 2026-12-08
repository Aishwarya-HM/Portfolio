# Portfolio Website Setup Guide

## Updates Made

Your portfolio has been successfully updated with the following features:

### 1. ✅ Hero Section Updates
- **New Headline**: Changed to "AI/ML Engineer • Full-Stack Developer • Published Author (Taylor & Francis & IEEE)"
- **Hero Image**: Added the professional anime-style illustration showing you coding with tech stack icons and cityscape backdrop
- **Resume Download Button**: New button added next to "Explore My Work" and "View Projects" buttons

### 2. ✅ Featured Projects Section
- **Published Badge**: Projects marked as published now display a highlighted "Published" badge
- **GitHub Repository Button**: Each project now has a clickable "GitHub Repo" button linking to its repository
- **Consistent Styling**: All buttons follow the existing design system

### 3. ✅ Research & Publications Section
- **New Section**: Dedicated publications section displaying your research papers
- **Paper Links**: "View Paper" buttons linking to published papers via DOI
- **DOI Display**: Digital Object Identifier displayed for each publication
- **Professional Layout**: Clean, organized presentation with title, authors, publisher, year, and abstract

### 4. ✅ Navigation Updates
- **Publications Link**: Added to both desktop and mobile navigation menus
- **Scroll Tracking**: Publications section is properly tracked during scroll navigation

---

## Required Setup Steps

### Step 1: Add Your Resume PDF
1. Create or prepare your resume as a PDF file
2. Name it `resume.pdf`
3. Add it to the `/public` folder
4. The Download Resume button will automatically work

### Step 2: Update Publication Details
Edit `/components/publications.tsx` and replace the placeholder data:

\`\`\`typescript
{
  title: 'Your actual paper title',
  authors: 'Your name, Co-authors',
  publisher: 'Publisher name',
  year: 2024,
  doi: '10.xxxx/actual.doi.number',
  paperUrl: 'https://doi.org/10.xxxx/actual.doi.number',
  abstract: 'Your paper abstract here...',
}
\`\`\`

### Step 3: Update GitHub Repository URLs
Edit `/components/projects.tsx` and update each project's GitHub URL:

\`\`\`typescript
githubUrl: 'https://github.com/your-username/actual-repo-name'
\`\`\`

Current placeholder URLs:
- LexAssist: `https://github.com/shreya-ashoka/lexassist`
- Answer Evaluation System: `https://github.com/shreya-ashoka/answer-evaluation-system`
- Cervical Cancer Risk: `https://github.com/shreya-ashoka/cervical-cancer-risk`
- Music Recommendation: `https://github.com/shreya-ashoka/music-recommendation-system`

### Step 4: Update Published Project Markers
In `/components/projects.tsx`, set `isPublished: true` for any projects that have been published:

\`\`\`typescript
{
  title: 'Your Project',
  // ... other fields
  isPublished: true,  // Change to true if published
  githubUrl: 'https://github.com/...'
}
\`\`\`

Currently marked as published:
- Efficient Automated Evaluation of Answer Scripts (isPublished: true)

---

## File Locations

- **Hero Section Component**: `/components/hero.tsx`
- **Projects Section**: `/components/projects.tsx`
- **Publications Section**: `/components/publications.tsx` (NEW)
- **Navigation**: `/components/navbar.tsx`
- **Main Page**: `/app/page.tsx`
- **Hero Image**: `/public/hero-section.jpg` (Added)

---

## Features Summary

### Resume Download
- Click "Download Resume" button in the hero section
- Downloads from `/public/resume.pdf`
- Automatic filename: `Shreya_Ashoka_Resume.pdf`

### Project Management
- Each project displays a "Published" badge if marked
- GitHub repository link for easy access
- Expandable details section for full project information
- Consistent styling with hover effects

### Publications Showcase
- Dedicated section for research papers
- DOI displayed for citation purposes
- Links to view full papers
- Publication year and publisher information
- Author attribution

### Navigation
- All sections included in sticky navbar
- Smooth scroll navigation
- Active section highlighting
- Mobile-responsive menu

---

## Backend Integration (Optional)

If you want to add backend functionality:

### Contact Form Integration
The existing `/app/api/contact/route.ts` is already set up. Update it with your email service:

\`\`\`typescript
// Example using Resend or similar service
const { data, error } = await resend.emails.send({
  from: 'noreply@yourportfolio.com',
  to: 'your-email@gmail.com',
  subject: `New message from ${name}`,
  html: `<p>${message}</p>`,
})
\`\`\`

### Database for Portfolio Stats (Optional)
If you want to track page views, contact inquiries, or project interests:
- Set up a Supabase table for analytics
- Track contact form submissions
- Monitor most-viewed projects

---

## Browser Testing Checklist

- [ ] Hero section displays correctly on mobile and desktop
- [ ] Resume download button works
- [ ] Published badges show on projects
- [ ] GitHub buttons link correctly
- [ ] Publication links open in new tab
- [ ] Navigation menu highlights active section
- [ ] Mobile menu is responsive
- [ ] All images load properly
- [ ] Hover effects work smoothly

---

## Customization Tips

1. **Colors**: Update design tokens in `/app/globals.css`
2. **Typography**: Modify font sizes and weights in component styles
3. **Images**: Replace project placeholder images in `/public/projects/`
4. **Hero Image**: The current hero image is at `/public/hero-section.jpg`
5. **Links**: Update all social links, GitHub URLs, and email addresses

---

## Deployment

When deploying to Vercel:
1. Ensure `/public/resume.pdf` is included
2. All GitHub URLs should be correct and public
3. Publication DOI links should be active
4. Test all external links post-deployment

---

## Support

For any issues:
1. Check browser console for errors
2. Verify all files are in correct locations
3. Ensure external links are properly formatted
4. Check image paths are correct

Enjoy your updated portfolio! 🚀
