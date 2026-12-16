# How to contribute

Thanks for helping! You don't need to install anything. Everything can be done in the browser.

## Fix a typo or add to a page

1. Open the repository on GitHub and click into the file you want to change (notes live in the `notes` folder).
2. Click the **pencil icon** (Edit this file) at the top right of the file.
3. Make your change. Pages are written in Markdown: `#` for headings, `-` for bullet lists, and backticks around `commands`.
4. Click **Commit changes...**, write a short note about what you changed, and choose **Propose changes**.
5. Click **Create pull request**. The repository owner reviews it and merges it, and the website updates a minute or two later.

If you've been added as a collaborator, you can commit straight to `main` instead.

## Add a new notes page

1. Open the `notes` folder and click **Add file → Create new file**.
2. Name it something like `my-topic.md` (lowercase, dashes, ending in `.md`).
3. Start the file with these lines so it gets the site's look:

   ```
   ---
   layout: default
   title: My topic
   ---

   # My topic
   ```

4. Write your notes below, then propose the change as above.
5. Add a link to it from `notes/index.md` so people can find it.

## Ground rules

- Double-check commands in a lab VM before adding them.
- Don't paste real exam questions (that breaks the CompTIA exam agreement). Write your own practice questions instead.
- Be kind in reviews. We're all learning.
