# Contributing to the Resume Site

This is a static resume site built with HTML, CSS, and JavaScript modules. The main project data lives in `data.js`; the page structure and project navigation live in `index.html`.

## Adding a new skill

1. Open `data.js`.
2. Find the `const skills = [...]` array near the bottom of the file.
3. Add an object with a `title` and a short `description`:

   ```js
   {
     title: "Example Skill",
     description: "Short explanation of the skill",
   },
   ```

4. Keep the skills sorted alphabetically by `title`.
5. Do not edit the rendering code below the array. It automatically creates the skill cards in the element with the `grid-box` ID.

Use consistent capitalization and concise descriptions. The skill title is displayed as a heading, and the description is displayed below it.

## Adding a new project

1. Add a project object to the `Projects` array at the top of `data.js`.
2. Include the required fields:

   ```js
   {
     title: "Project Name",
     summary: "One-sentence summary shown on the project card",
     description: "Longer description shown in the project viewer",
     features: [
       "Important feature one",
       "Important feature two",
     ],
     techStack: ["Technology One", "Technology Two"],
     emoji: "🚀",
   },
   ```

3. Add `githubLink` when the project has a public repository or live URL:

   ```js
   githubLink: "https://example.com/project",
   ```

4. Add a `video` filename when the project has a demo video. Store the video in `src/vids/` and reference only its filename:

   ```js
   video: "example-project.webm",
   ```

   If there is no video, omit the `video` field. The viewer will show its video placeholder automatically.

5. Add a matching button to the `.project-nav-list` in `index.html`. The button's argument must match the project's one-based position in the `Projects` array:

   ```html
   <button type="button" class="outline w-100" onclick="viewProject(11)">
       Example Project
   </button>
   ```

   Keep the navigation order synchronized with the `Projects` array. If a project is inserted or removed, update the IDs of the buttons that follow it.

Project cards are generated automatically by `index.js`, but the view-engine navigation is currently maintained manually in `index.html`.

## Local preview

Because the site uses ES modules, serve the repository over HTTP instead of opening `index.html` directly:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser.

## Validation checklist

Before submitting changes:

- Run `node --check data.js` to verify JavaScript syntax.
- Run `git diff --check` to catch whitespace errors.
- Confirm new project videos are present in `src/vids/` and load in the viewer.
- Open the site locally and check the skills grid, project cards, project navigation, video, features, tech stack, and share link.
- Verify project navigation indexes still point to the intended projects.

Keep changes focused, preserve existing project data, and avoid committing generated or unrelated files.
