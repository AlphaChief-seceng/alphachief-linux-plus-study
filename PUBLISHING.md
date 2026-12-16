# Publishing this site with GitHub Pages

No installs needed. Everything happens on github.com in your browser.

1. **Create a free GitHub account** at github.com if you don't have one.
2. **Create the repository.** Click **+** (top right) → **New repository**. Name it `linux-plus-study`, choose **Public**, leave everything else alone, and click **Create repository**.
   - Using a different name? Change `baseurl` in `_config.yml` to match, or the styling will break.
   - Free accounts need a public repository for Pages.
3. **Upload the files.** On the new empty repo page, click **uploading an existing file**. Unzip `linux-plus-study.zip` on your computer, open the folder, select everything inside it (including the `_layouts` folder and `_config.yml`), and drag it all onto the page. Click **Commit changes**.
4. **Turn on Pages.** Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then **Save**.
5. **Wait a minute or two**, then refresh that Settings → Pages screen. It shows your site's address, which looks like `https://YOUR-USERNAME.github.io/linux-plus-study/`. Put that address in `README.md` too.
6. **Share it.** Send classmates the website link for studying, and the repository link if they want to suggest edits (see `CONTRIBUTING.md`). To let someone edit directly, go to **Settings → Collaborators → Add people**.

Every time a change is committed, the site rebuilds itself automatically. You can watch progress in the repo's **Actions** tab.
