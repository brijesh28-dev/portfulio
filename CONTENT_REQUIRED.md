# Personal Content Required Before Public Launch

All placeholder personal details, project case studies, and external links are centralized in:

- `src/config/portfolioIdentity.ts`
- `src/config/portfolioContent.ts`

Before enabling search-engine indexing (removing `noindex, nofollow` in `index.html` and `public/robots.txt`), provide the following real assets and information:

1. **Identity & Biography**
   - Full Name (replaces `YOUR NAME`)
   - Professional Title / Role
   - Short Introduction & Editorial Biography
   - Availability Status
   - Profile Portrait Image (`public/media/profile.webp` or similar)

2. **Real Projects & Screenshots**
   - 3–6 real project entries (`title`, `year`, `discipline`, `summary`, `challenge`, `architecture`, `stack`, live/repo links)
   - High-resolution project screenshots (`16:10` aspect ratio) to replace procedural placeholder artwork plates in `ExhibitionPlate.tsx`

3. **Skills & Capabilities**
   - Finalize the 4 capability clusters and tool lists in `PORTFOLIO_CONTENT.capabilities`

4. **Contact & Social Channels**
   - Real contact email (replaces `hello@your-domain.example`)
   - GitHub profile URL & handle
   - LinkedIn profile URL & handle
   - X / Twitter or other preferred channel (optional)
   - Resume / CV PDF (`public/resume.pdf`)
