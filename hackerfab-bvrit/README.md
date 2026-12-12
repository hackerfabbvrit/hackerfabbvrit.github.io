# HackerFab BVRIT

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

A blank photo uses initials. A blank LinkedIn link uses the faculty member’s labelled BVRIT profile when available. The **institution** fields also record the sources of the nine faculty portraits. Students’ years are taken from the 2026 club roster. For roster changes, also update the plain-text fallback in **team.html** and the membership totals on the home and team pages.

## Where to edit content

| Website content | Files |
| --- | --- |
| Home, project cards and lab totals | index.html |
| Lab description and logo | about.html, assets/brand/ |
| Project status and full deliverable lists | projects.html and the four individual equipment pages |
| Project records | tube-furnace.html, spin-coater.html, sputtering.html, photolithography.html |
| Timeline | journey.html |
| Photo gallery and captions | gallery.html, assets/photos/ |
| Report titles and PDFs | documentation.html, reports/ |
| Colours, type and responsive layout | assets/site.css |
| Menu, gallery and team filters | assets/site.js |

The gallery includes supplied work images and photographs from the lab reports. The two in-development project illustrations are conceptual. The September spin-coater measurement refers to the recorded test run. The inauguration PDF is a web edition with student roll numbers omitted. Report dates describe the period covered by each document. Current equipment status follows the team’s December 2026 update.

The visual reference was [HackerFab IIT Bombay](https://hackerfabiitb.org/). The institutional portraits come from [BVRIT ECE](https://bvrit.ac.in/ece/faculty/) and [BVRIT Basic Sciences & Humanities](https://bvrit.ac.in/bs-h/faculty/). Fonts and their licences are in **assets/fonts/**.
