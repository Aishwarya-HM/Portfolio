# Customization Template - Data to Update

## 1. Add Resume PDF (REQUIRED)
**File:** `/public/resume.pdf`
- Create your resume PDF
- Place in `/public/` folder
- Named exactly `resume.pdf`
- Download Resume button in hero will automatically work

---

## 2. Update Project GitHub URLs
**File:** `/components/projects.tsx`

Find and update each project's `githubUrl`:

\`\`\`typescript
const projects = [
  {
    title: 'AI-Driven Legal Assistant (LexAssist)',
    // ... other fields
    isPublished: false,
    githubUrl: 'https://github.com/YOUR-USERNAME/lexassist',  // ← UPDATE THIS
  },
  {
    title: 'Efficient Automated Evaluation of Answer Scripts using LLMs, NLP, and Deep Learning',
    // ... other fields
    isPublished: true,
    githubUrl: 'https://github.com/YOUR-USERNAME/answer-evaluation-system',  // ← UPDATE THIS
  },
  {
    title: 'Cervical Cancer Risk Assessment System',
    // ... other fields
    isPublished: false,
    githubUrl: 'https://github.com/YOUR-USERNAME/cervical-cancer-risk',  // ← UPDATE THIS
  },
  {
    title: 'Sentiment-Based Music Recommendation System',
    // ... other fields
    isPublished: false,
    githubUrl: 'https://github.com/YOUR-USERNAME/music-recommendation-system',  // ← UPDATE THIS
  },
]
\`\`\`

---

## 3. Mark Published Projects
**File:** `/components/projects.tsx`

Set `isPublished: true` for projects that have been published:

\`\`\`typescript
{
  title: 'Your Project Title',
  description: 'Description...',
  // ... other fields
  isPublished: true,  // ← Change to true if published
  githubUrl: 'https://github.com/...'
},
\`\`\`

**Current Status:**
- ✅ Efficient Automated Evaluation of Answer Scripts - `isPublished: true`
- ❌ AI-Driven Legal Assistant - `isPublished: false` (change if published)
- ❌ Cervical Cancer Risk Assessment - `isPublished: false` (change if published)
- ❌ Sentiment-Based Music Recommendation - `isPublished: false` (change if published)

---

## 4. Update Publications Data
**File:** `/components/publications.tsx`

Replace placeholder publication data with your actual publications:

\`\`\`typescript
const publications = [
  {
    title: 'REPLACE: Actual paper title',
    authors: 'Your Name, Co-authors',
    publisher: 'Taylor & Francis',  // or IEEE, ACM, etc.
    year: 2024,
    doi: '10.xxxx/actual.doi.number',  // Your actual DOI
    paperUrl: 'https://doi.org/10.xxxx/actual.doi.number',  // Link to paper
    abstract: 'Your paper abstract here...',
  },
  {
    title: 'REPLACE: Another paper title',
    authors: 'Your Name, Co-authors',
    publisher: 'IEEE',
    year: 2024,
    doi: '10.1109/actual.doi.number',  // Your actual DOI
    paperUrl: 'https://doi.org/10.1109/actual.doi.number',  // Link to paper
    abstract: 'Your paper abstract here...',
  },
  // Add more publications as needed
]
\`\`\`

**Fields to Update:**
- `title` - Your paper's full title
- `authors` - Author names (e.g., "John Doe, Jane Smith, et al.")
- `publisher` - Publisher (Taylor & Francis, IEEE, ACM, etc.)
- `year` - Publication year (e.g., 2024)
- `doi` - Digital Object Identifier (e.g., 10.1080/xxxxx)
- `paperUrl` - URL to access the paper (usually DOI link)
- `abstract` - Brief summary of your paper

---

## 5. Update Project Images (Optional)
**Location:** `/public/projects/`

Replace placeholder images with your actual project screenshots:
- `legal-ai.jpg` - LexAssist project image
- `answer-eval.jpg` - Answer evaluation system image
- `healthcare.jpg` - Cervical cancer system image
- `music-ai.jpg` - Music recommendation system image

---

## 6. Update Resume Download Filename (Optional)
**File:** `/components/hero.tsx` (if you want to change the filename)

Current setup downloads as `Shreya_Ashoka_Resume.pdf`. To change:

\`\`\`typescript
const handleResumeDownload = () => {
  const link = document.createElement('a')
  link.href = '/resume.pdf'
  link.download = 'YOUR_NAME_Resume.pdf'  // ← Change this
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
\`\`\`

---

## 7. Navigation Links (Already Updated)
**File:** `/components/navbar.tsx`

✅ Publications section already added to navigation
✅ No changes needed here

---

## Summary Checklist

### Must Do (for functionality)
- [ ] Add `/public/resume.pdf`
- [ ] Update GitHub URLs in projects
- [ ] Update publication data with real papers
- [ ] Update DOI links for publications

### Should Do (for accuracy)
- [ ] Set correct `isPublished` status for projects
- [ ] Update project descriptions if needed
- [ ] Replace project images in `/public/projects/`
- [ ] Update author names if different

### Nice to Have (for polish)
- [ ] Add more publications as published
- [ ] Update project tags
- [ ] Add more projects
- [ ] Update skills or certifications

---

## Testing After Updates

Run through these tests after making changes:

1. **Resume Download**
   - Click "Download Resume" button
   - Verify file downloads correctly

2. **GitHub Links**
   - Click each project's "GitHub Repo" button
   - Verify links work and open in new tab

3. **Publication Links**
   - Click each publication's "View Paper" button
   - Verify DOI links work

4. **Published Badges**
   - Verify badge appears on published projects
   - Check styling matches your theme

5. **Navigation**
   - Scroll through page
   - Verify Publications section highlights in nav
   - Test mobile menu includes Publications

---

## File Locations Quick Reference

| Item | Location | Type |
|------|----------|------|
| Resume | `/public/resume.pdf` | File |
| Hero Image | `/public/hero-section.jpg` | Image (Added) |
| Project Images | `/public/projects/*.jpg` | Images |
| Projects Data | `/components/projects.tsx` | Component |
| Publications Data | `/components/publications.tsx` | Component |
| Navigation | `/components/navbar.tsx` | Component |

---

## Example: Complete Publication Entry

\`\`\`typescript
{
  title: 'Efficient Automated Evaluation of Answer Scripts using Large Language Models, NLP, and Deep Learning',
  authors: 'Shreya Ashoka, Dr. Rajesh Kumar, Prof. Amit Singh',
  publisher: 'Taylor & Francis Online',
  year: 2024,
  doi: '10.1080/09537325.2024.1234567',
  paperUrl: 'https://doi.org/10.1080/09537325.2024.1234567',
  abstract: 'This paper presents a hybrid AI system combining OCR, CNNs, and LLMs for automated evaluation of handwritten answer scripts. The system achieved 93.8% accuracy while reducing evaluation time by 70%, demonstrating significant potential for educational automation and practical deployment in examination systems.',
},
\`\`\`

---

Ready to customize! 🎉
