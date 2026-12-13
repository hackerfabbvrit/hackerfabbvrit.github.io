# HackerFab @ BVRIT

The student fabrication lab at B V Raju Institute of Technology, Narsapur. This folder is a static website. To view it on your computer, extract the full ZIP and open **index.html** in a browser. Keep its folders together.

## Publish to GitHub Pages

### Upload through the GitHub website

1. Sign in to GitHub and create a **public** repository named **hackerfab-bvrit**. Choose an empty repository.
2. Open the folder you extracted. Enter the folder that contains **index.html**, **assets**, and **reports**.
3. In the new repository, choose **uploading an existing file** on the setup screen. For a repository that already has a commit, choose **Add file → Upload files**.
4. Drag the contents of the folder into the upload area. Keep **assets** and **reports** as folders. After the upload, **index.html** should appear at the top of the file list, next to these two folders. Commit the files to **main**.
5. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then click **Save**.
6. Check **Actions** for the Pages deployment. After it succeeds, return to **Settings → Pages → Visit site**. A repository with the suggested name normally has the address `https://YOUR-USERNAME.github.io/hackerfab-bvrit/`.

### Push with Git from your computer

If you prefer the terminal, create the empty GitHub repository from step 1. Leave the README, licence, and .gitignore options unchecked. On Windows, open the extracted folder containing **index.html**, right-click the folder background, and choose **Open in Terminal**, or open Git Bash there.

Replace **YOUR-USERNAME** with the GitHub account or organisation that owns the repository, then run:

```sh
git init -b main
git add .
git commit -m "Add HackerFab BVRIT website"
git remote add origin https://github.com/YOUR-USERNAME/hackerfab-bvrit.git
git push -u origin main
```

Complete GitHub’s sign-in prompt if it appears. Then follow steps 5 and 6 above to enable Pages. For future changes, save the edited files and run:

```sh
git add .
git commit -m "Update lab website"
git push
```

GitHub’s guides cover [publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [pushing existing files](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).

## Update the team directory

1. Place a named portrait in **assets/people/**. A square JPG, PNG or WebP works well.
2. Open **assets/team-profiles.js** and find the member by name. Set **photo** to the relative file path, such as `assets/people/akanksha-nalla.jpg`. Match the filename’s capitalisation and extension.
3. Set **linkedin** to the member’s full public LinkedIn profile URL, copied from their profile. The whole card, including their portrait, opens that address in a new tab.
4. Save and reload **team.html** to check the result. Commit and push the edit to update the public website.

A blank photo uses initials. A blank LinkedIn link uses the faculty member’s labelled BVRIT profile when available. The **institution** fields also record the sources of the nine faculty portraits. Students’ years are taken from the 2026 club roster. For roster changes, also update the plain-text fallback and membership totals in **team.html**.

## Where to edit content

| Website content | Files |
| --- | --- |
| Home, project cards and lab totals | index.html |
| Lab logo and browser icon | assets/brand/logo.webp and assets/brand/favicon.png |
| Project status and deliverables | projects.html and the five equipment pages |
| Project records | tube-furnace.html, spin-coater.html, sputtering.html, photolithography.html, chemical-vapour-deposition.html |
| Discord, LinkedIn, Instagram and lab email | The homepage introduction in index.html and the footer on each HTML page |
| Student applications and the prefilled email subject | The Apply to Join section in index.html |
| Timeline | journey.html |
| Photo gallery and captions | gallery.html, assets/photos/ |
| Report titles and PDFs | documentation.html, reports/ |
| Colours, type and responsive layout | assets/site.css |
| Menu, gallery and team filters | assets/site.js |

Testing is in progress on the tube furnace and spin coater. Sputtering and photolithography are in development. Chemical Vapour Deposition is planned. The drawings on the three project records illustrate the concepts. The gallery includes workshop photographs and two views of the spin coater’s custom hardware from its technical report.

## Add bench notes after a project

Each equipment page has a **Bench notes** section with the HTML ID **bench-notes**. Put the equipment’s new PDF in **reports/** and add a link inside that section. For a section within a PDF, add a page fragment to the filename, such as `reports/spin-coater-technical.pdf#page=2`. Open the link and check the printed table against the destination page. Add the document to **documentation.html** if it belongs in the general catalogue.

This edition includes three original PDFs. The tube furnace report has construction and component descriptions on pages 2–5 and validation requirements on page 10. The spin coater report has electrical ratings on page 1, a hardware bill of materials on page 2 and a glass-substrate test on page 8. The lab overview describes all five projects. The three reports open directly on GitHub Pages.

When updating a GitHub repository that already hosts an older edition, remove its superseded PDFs from **reports/** in the same commit as the update. Compare that folder with the three PDFs in this download.

The visual reference was [HackerFab IIT Bombay](https://hackerfabiitb.org/). The institutional portraits come from [BVRIT ECE](https://bvrit.ac.in/ece/faculty/) and [BVRIT Basic Sciences & Humanities](https://bvrit.ac.in/bs-h/faculty/). Fonts and their licences are in **assets/fonts/**.
