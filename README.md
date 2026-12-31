# RISE_2027 website

Static site (HTML, CSS, JavaScript). No build step. Open `index.html`, or use VS Code's Live Server.
Each page is a normal HTML file: header, navigation and footer are repeated in each, so use
**Edit > Replace in Files** (Ctrl+Shift+H) to change shared details everywhere.

## How to edit
- **Logo:** replace `assets/logo/college-logo.png` with the official logo, same name (square image works best).
- **Gallery photos:** put WebP/JPG files (about 1600x1000) in `assets/images/gallery/`. In `index.html` and `gallery.html`, edit each `GALLERY ITEM` block (src, alt, title, date). Copy a block to add one.
- **Profiles:** in `committee.html` and `index.html`, copy or delete blocks from `PROFILE START` to `PROFILE END`. Photos go in `assets/images/committee/` or `speakers/`; change the `src` and `alt`.
- **Dates:** search all files for `February 2027` and update the `datetime` values. Countdown: `data-start` and `data-end` in `index.html`.
- **Contact details:** replace the bracketed text in `contact.html`, `index.html` and every footer.
- **Google Forms:** replace `[ADD PAPER SUBMISSION GOOGLE FORM URL]` in `submission.html` and `[ADD REGISTRATION GOOGLE FORM URL]` in `registration.html`.
- **Template and guidelines:** add files to `documents/`, then set the `href` in `submission.html` (e.g. `documents/guidelines.pdf`).
- **Map:** replace `[ADD GOOGLE MAPS LINK]` in `contact.html`.
- **Themes:** edit the `THEME` blocks in `themes.html` and `index.html`.
- **Colours and fonts:** variables at the top of `css/style.css`.

## Deploy to GitHub Pages
1. Create a repository and upload the contents of this folder (`index.html` at the top level).
2. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
3. In `404.html`, set `<base href="/your-repository-name/">` (use `/` for a custom domain or user site).
4. After publishing, you can add `og:url` and `og:image` tags for link previews.

## Still to be added by you
- [ ] College logo
- [ ] Email, phone, address, website, social links, map link
- [ ] Names, designations, departments, institutions, biographies and photos
- [ ] Event photos, titles and dates
- [ ] Both Google Form URLs
- [ ] Submission guidelines and paper template
- [ ] Registration information and process
- [ ] Confirmation of conference themes
- [ ] Brochure and poster, if any
