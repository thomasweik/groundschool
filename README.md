# Ground School

A learning app: a swipeable feed, narrated explainer videos, and step-by-step courses with spaced review.
It is a plain website with no build step. Everything it needs is in this folder.

## Put it on your iPhone (no Xcode)

1. Create a new **public** repository on GitHub, for example `groundschool`.
2. Upload everything in this folder to it, keeping the folder structure. From Terminal:

   ```
   cd path/to/this/folder
   git init
   git add .
   git commit -m "Ground School"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/groundschool.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**,
   Branch to **main** and folder to **/ (root)**. Save. After a minute or two the site is live at
   `https://YOUR-USERNAME.github.io/groundschool/`.
4. On your iPhone, open that address in **Safari**. Tap **Share**, then **Add to Home Screen**.

It opens full screen from its own icon. After the first visit it works offline, including the videos.
Progress is stored on the phone, in that Home Screen app.

## Updating

Change or add files, then:

```
python3 tools/build-sw.py     # refreshes the offline file list
git add . && git commit -m "Update" && git push
```

Open the app once while online and it picks up the new version. Close and reopen it to see the change.

## Where things are

| Path | What it holds |
|---|---|
| `index.html` | The page. Lists which content files to load. |
| `app.js`, `app.css` | The app: screens, lesson player, plan, review. |
| `figures.js` | Animated and interactive diagrams. |
| `content/` | All lessons and feed cards. One file per subject. |
| `content/more-*.js`, `figures-more.js` | Later units added to the end of a course, and the diagrams they use. |
| `audio/` | Narration for the videos, and `marks.js` with scene timings. |
| `icons/`, `manifest.webmanifest`, `sw.js` | Home Screen icon and offline support. |
| `tools/make-audio.py` | Regenerates narration from the video scripts (needs Piper and ffmpeg). |
| `tools/build-sw.py` | Rebuilds the offline file list. |

## Adding a subject

Copy the shape of any file in `content/`, give the track a new `id`, add a `<script>` line for it in
`index.html`, and add a color pair for that id in `app.css` (`--id` and `--id-soft`).
To have it appear in the daily plan, add its id to one of the `GROUPS` in `app.js`.
It joins the "All topics sequentially" run on the Today screen by itself, in the order the files are listed in `index.html`.

## Notes

The narration voice is a free synthetic voice licensed for non-commercial use.
Lesson content is study material written from general knowledge. For anything that matters, such as
exam preparation, check it against the official source.
