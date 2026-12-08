# 🚀 Quick Reference Card

## What Was Added

| Feature | Status | Location |
|---------|--------|----------|
| Updated Headline | ✅ Done | `components/hero.tsx` |
| Hero Image | ✅ Done | `public/hero-section.jpg` |
| Download Resume Button | ✅ Done | `components/hero.tsx` |
| Published Badges | ✅ Done | `components/projects.tsx` |
| GitHub Repo Buttons | ✅ Done | `components/projects.tsx` |
| Publications Section | ✅ Done | `components/publications.tsx` (NEW) |
| Publications in Nav | ✅ Done | `components/navbar.tsx` |

---

## What You Need To Do

### 1️⃣ Add Resume (REQUIRED)
\`\`\`
File: /public/resume.pdf
Action: Upload your resume PDF
Time: 1 minute
\`\`\`

### 2️⃣ Update GitHub URLs
\`\`\`
File: /components/projects.tsx
Lines: 19, 29, 39, 49 (githubUrl fields)
Replace: Placeholder URLs with your repos
Time: 2 minutes
\`\`\`

### 3️⃣ Update Publications
\`\`\`
File: /components/publications.tsx
Lines: 6-25 (publications array)
Replace: Titles, authors, DOIs, links
Time: 5 minutes
\`\`\`

### 4️⃣ Mark Published Projects
\`\`\`
File: /components/projects.tsx
Lines: 20, 30, 40, 50 (isPublished field)
Update: Set to true for published projects
Time: 1 minute
\`\`\`

---

## Code Snippets Ready to Copy

### GitHub URL Template
\`\`\`typescript
githubUrl: 'https://github.com/YOUR-USERNAME/repo-name'
\`\`\`

### Published Flag Template
\`\`\`typescript
isPublished: true  // or false
\`\`\`

### Publication Template
\`\`\`typescript
{
  title: 'Your Paper Title Here',
  authors: 'Your Name, Co-authors',
  publisher: 'Taylor & Francis',
  year: 2024,
  doi: '10.xxxx/your.doi.number',
  paperUrl: 'https://doi.org/10.xxxx/your.doi.number',
  abstract: 'Your paper abstract text here...'
}
\`\`\`

---

## File Locations

\`\`\`
/public/
  ├── hero-section.jpg ✅ (Added)
  └── resume.pdf ❌ (Need to add)

/components/
  ├── hero.tsx ✅ (Updated)
  ├── projects.tsx ✅ (Updated)
  ├── publications.tsx ✅ (NEW)
  └── navbar.tsx ✅ (Updated)

/app/
  └── page.tsx ✅ (Updated)
\`\`\`

---

## Current Data (Update These)

### Projects (in `/components/projects.tsx`)

| Project | Published | GitHub URL |
|---------|-----------|-----------|
| LexAssist | false | `https://github.com/shreya-ashoka/lexassist` |
| Answer Evaluation | **true** | `https://github.com/shreya-ashoka/answer-evaluation-system` |
| Cervical Cancer | false | `https://github.com/shreya-ashoka/cervical-cancer-risk` |
| Music Recommendation | false | `https://github.com/shreya-ashoka/music-recommendation-system` |

### Publications (in `/components/publications.tsx`)

| # | Title | Publisher | Year | DOI |
|---|-------|-----------|------|-----|
| 1 | Efficient Automated Evaluation... | Taylor & Francis | 2024 | 10.1080/xxxx.xxxx |
| 2 | Large Language Models for... | IEEE | 2024 | 10.1109/xxxx.xxxx |

---

## Testing Commands

\`\`\`bash
# Local development
npm run dev

# Build test
npm run build

# Start production build
npm start
\`\`\`

---

## Before Deploy Checklist

\`\`\`bash
✓ Resume.pdf added to /public/
✓ GitHub URLs updated
✓ Publications data updated
✓ Click Download Resume → works
✓ Click GitHub buttons → work
✓ Click View Paper → works
✓ Navigation includes Publications
✓ No console errors
✓ Test on mobile
✓ Test on desktop
\`\`\`

---

## One-Line Updates

### Update Resume Filename (optional)
`/components/hero.tsx` line 82:
\`\`\`typescript
link.download = 'YOUR_NAME_Resume.pdf'
\`\`\`

### Add More Publications
Copy this to `/components/publications.tsx` publications array:
\`\`\`typescript
{ title: '...', authors: '...', publisher: '...', year: 2024, doi: '...', paperUrl: '...', abstract: '...' }
\`\`\`

### Add More Projects
Copy this to `/components/projects.tsx` projects array:
\`\`\`typescript
{ title: '...', description: '...', image: '...', tags: [], highlights: [], details: '...', isPublished: false, githubUrl: '...' }
\`\`\`

---

## Navigation Flow

**Before:** About → Projects → Experience → Skills → Certifications → Contact

**After:** About → Projects → Experience → Skills → **Publications** ← NEW → Certifications → Contact

---

## Button Changes

| Button | Type | Where |
|--------|------|-------|
| Download Resume | Primary-outline | Hero section |
| GitHub Repo | Primary text | Each project |
| View Paper | Primary text | Each publication |
| View Details | Primary text | Each project (existing) |

---

## Styling Reference

**Published Badge:**
- Color: Accent (20% opacity)
- Border: Accent (40% opacity)
- Position: Top-right of project title
- Font: Bold, small text

**GitHub Button:**
- Color: Primary text
- Hover: Accent color
- Icon: Github icon
- Opens: New tab

**View Paper Button:**
- Color: Primary text
- Hover: Accent color
- Icon: ExternalLink icon
- Opens: New tab

---

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components respond automatically with Tailwind prefixes (sm:, md:, lg:)

---

## Documentation Files

- 📄 `PORTFOLIO_UPDATES_README.md` - Full overview
- 📄 `CHANGES_SUMMARY.md` - What changed
- 📄 `CUSTOMIZE_DATA.md` - How to customize
- 📄 `PORTFOLIO_SETUP.md` - Setup instructions
- 📄 `VISUAL_UPDATES.md` - Design guide
- 📄 `QUICK_REFERENCE.md` - This file

---

## External Resources to Update

- LinkedIn profile (add publications)
- GitHub account (verify repositories are public)
- Google Scholar (add papers)
- ResearchGate (share papers)
- Personal website (if different)

---

## Support Quick Links

| Issue | Solution |
|-------|----------|
| Resume button not working | Add resume.pdf to /public/ |
| GitHub links broken | Check URLs and that repos are public |
| Publications don't open | Verify DOI format is correct |
| Hero image not showing | Check /public/hero-section.jpg exists |
| Published badge missing | Set isPublished: true |
| Navigation not working | Clear cache and rebuild |

---

## Time Estimates

| Task | Time |
|------|------|
| Add resume PDF | 1 min |
| Update GitHub URLs | 2 min |
| Update publications | 5 min |
| Mark published projects | 1 min |
| Test all features | 5 min |
| Deploy | 5 min |
| **TOTAL** | **~20 min** |

---

## Git Commit Message

\`\`\`
feat: enhance portfolio with publications section and project links

- Add Publications & Research section
- Add Download Resume button
- Add GitHub repository links to projects
- Add Published badges for published projects
- Update headline to include publisher credentials
- Add professional hero image
- Update navigation menu
\`\`\`

---

## Environment Variables

None required for these updates!
All data is hardcoded in components.

---

## Troubleshooting

**Problem:** Buttons not styled correctly
**Solution:** Clear cache, run `npm run dev`

**Problem:** Image not showing
**Solution:** Check file exists at `/public/hero-section.jpg`

**Problem:** Links don't work
**Solution:** Check URLs are correct, repos are public

**Problem:** Section not in navigation
**Solution:** Check `sections` array in `navbar.tsx`

---

## Success Criteria

✅ When all tasks done:
- Download Resume button works
- GitHub buttons link to repos
- Publications display with DOIs
- Published badge shows on projects
- Navigation includes Publications
- Everything responsive on mobile
- No console errors
- Deploy successfully

---

**Ready to get started? Follow the "What You Need To Do" section above!** 🎉

Last updated: January 30, 2026
