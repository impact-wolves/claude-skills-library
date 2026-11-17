# Publish the library

This is a static site. No build step or server-side runtime is required.

## GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to its root (not the enclosing ZIP folder).
2. In the repository, open **Settings → Pages**.
3. Under build and deployment, choose **Deploy from a branch**, select the default branch and the **/(root)** folder, then save.
4. Wait for GitHub Pages to show the published URL. Open it and check the homepage, installation page, both skill pages, and each ZIP download.

## Cloudflare Pages

1. Create a Pages project and connect the GitHub repository, or use **Direct Upload** to upload this folder.
2. For a Git-connected project, set the production branch to your default branch, leave the build command empty, and set the build output directory to `/`.
3. Deploy, then open the assigned `pages.dev` URL and check the homepage, installation page, skill pages, and ZIP downloads.

## Updating content

- Edit the introduction and skill list in `README.md`.
- Edit installation steps in `INSTALL.md`.
- Edit skill details and instructions in each `skills/<skill-id>/SKILL.md`.
- Add another skill by adding a folder and its README, making a ZIP in `downloads/`, adding its catalog entry to `assets/site.js`, and adding its listing to `README.md`.

The pages fetch Markdown files at runtime. Open the site through GitHub Pages, Cloudflare Pages, or a local web server; opening `index.html` directly as a `file://` URL blocks those fetches in many browsers.
