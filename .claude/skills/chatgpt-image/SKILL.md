---
name: chatgpt-image
description: Generate a picture for raskell.io in ChatGPT through the Claude in Chrome extension, with one or two of the site's existing heroes uploaded as style references. Use when the user asks to generate, make, or render a hero, banner, social picture, or review card "in ChatGPT", "with the Chrome extension", or "like the last hero", or asks for an image in one of the site's existing aesthetics.
---

# Pictures from ChatGPT, driven through Chrome

The `images` skill decides what kind of picture is needed and what happens to it afterwards (`mise run hero`, review
cards, covers). This skill is the middle step: writing the prompt, choosing a style reference, running ChatGPT in the
user's Chrome, and bringing the file back. Read `images` first if the picture's kind is not yet clear.

## 1. Pick the kind and the size

| Kind | Size asked for | Where it ends up |
|---|---|---|
| Article hero | 3:1, at least 1440 px wide | `mise run hero <slug> <picture>` (badge, cover, front matter) |
| Review card | 1200x630 (1.9:1) | `static/review-<slug>.png`, `og_image` and `og_image_alt` in the review |
| Picture for a post only | 3:1 (same pipeline as a hero) or 16:9 | `static/social/<name>.png`, the `image` of an `x-<slug>.md` draft; never in a page unless asked |

## 2. Pick an aesthetic, and its reference

The full catalog, with paste-ready STYLE paragraphs and a table for choosing, is `../images/styles.md`; the table
below is the short version. Keep the two in step.

The site has several looks. Choose by the piece's mood, not by habit, and say which one you chose and why. Upload the
reference so ChatGPT matches its palette and hand; one picture is usually enough, two when the style alone is not
clear (for example one for the drawing style and one for the scene type).

| Aesthetic | Reference file | Suits |
|---|---|---|
| 16-bit pixel-art RPG, warm limited palette, small white robots | `static/your-agents-are-a-cluster.png`, `static/the-run-outlives-the-process.png` | agents, systems, old patterns in new clothes; the white robot is the mascot's disguise |
| Ukiyo-e woodblock print, Prussian blue and vermilion, small figures at work | `static/almost-irrelevant.png` (960x300, older format) | trade-offs, choosing between options, calm explainers |
| 1980s anime and city-pop illustration | `static/context-is-king.png`, `static/i-stopped-consuming.png` | personal pieces, routines, lifestyle, nostalgia |
| Mid-century cartoon (rubber-hose, flat colour) | `static/agent-experience.png` | playful explainers, developer experience |
| Dark painterly fantasy, a meme restaged | `static/the-spec-the-agent-does-not-write.png` | one sharp joke with a caption |
| Cinematic painted still, 1990s thriller lighting | `hero-prompt-review-the-code-breaker.md` (prompt only) | science and history reviews |
| Shan shui ink landscape meeting white modern architecture | `static/the-river-and-the-canal.png` | long essays, forecasts, infrastructure; wild and built meeting |
| A meme or game scene restaged, our mascot in the main role | `static/the-spec-the-agent-does-not-write.png` | one sharp joke; silly, never stale |

Look at the reference before uploading it. A new aesthetic is fine when the piece asks for it; add it to this table
afterwards.

## 3. Write the prompt

Save it as `hero-prompt-<slug>.md` in the repo root (gitignored, never committed). Follow the shape of the existing ones:

- the size line and "keep the content in a central band, away from the far edges";
- STYLE, naming the reference ("Match the attached picture: ...") and saying it is a companion, not a copy;
- SCENE, read from left to right, with the idea a first-time viewer should get at a glance;
- COMPOSITION, keeping a calm corner for the badge (top right by default, about 20% by 25%), and a calm strip at the
  bottom left if a caption will be added;
- TEXT: no words anywhere (captions are added by `mise run hero --caption`);
- what not to draw: no brand logos, no real people, no existing characters, no programming-language mascots, nothing
  copied from a book cover or a film.

## 4. Run it in Chrome

Load the Chrome tools in one ToolSearch call (`tabs_context_mcp`, `tabs_create_mcp`, `navigate`, `computer`, `find`,
`javascript_tool`, `file_upload`). If `tabs_context_mcp` says the extension is not connected, stop and ask the user to
reconnect it; meanwhile copy the prompt to the clipboard (`pbcopy < hero-prompt-<slug>.md`) so they can run it by hand.

1. Open a new tab at `https://chatgpt.com/` and open the **Raskell** project in the sidebar, so the picture lands with
   the others. Take a screenshot before typing: ChatGPT sometimes reopens an unrelated chat, and a prompt typed there
   lands in the wrong conversation.
2. Attach the reference: `find` the composer's file input (or the "+" / attach button) and `file_upload` the absolute
   path of the reference PNG.
3. Put the prompt in the composer. The composer is the last `.ProseMirror` element (`#prompt-textarea` is not always
   there). Inserting text by script is reliable and keeps line breaks:

   ```js
   const el = [...document.querySelectorAll('.ProseMirror')].pop();
   el.focus();
   const sel = window.getSelection(); sel.selectAllChildren(el); sel.collapseToEnd();
   document.execCommand('insertText', false, PROMPT);
   ```

   Screenshot, check the text and the attachment, then click send.
4. Wait without polling in a tight loop: one `javascript_tool` call that loops for up to two minutes, checking for a
   large image and that the page no longer says "Creating image":

   ```js
   for (let i = 0; i < 40; i++) {
     const imgs = [...document.querySelectorAll('main img')].filter(i => i.naturalWidth > 1000);
     if (imgs.length && !document.body.innerText.includes('Creating image')) break;
     await new Promise(r => setTimeout(r, 3000));
   }
   [...document.querySelectorAll('main img')].filter(i => i.naturalWidth > 1000).map(i => [i.naturalWidth, i.naturalHeight])
   ```

   The uploaded reference also counts as a large image, so compare the count with what was there before sending.
5. Show the user the result (a screenshot of the picture) and ask before iterating. Ask for changes in the same chat,
   one or two at a time, so the style holds.

## 5. Bring the file back

Downloading needs the user's explicit yes, every time: say the file name and that it goes to `~/Downloads`. Then save
the newest large image from the page:

```js
const imgs = [...document.querySelectorAll('main img')].filter(i => i.naturalWidth > 1500);
const img = imgs[imgs.length - 1];
const b = await (await fetch(img.src)).blob();
const a = document.createElement('a');
a.href = URL.createObjectURL(b); a.download = '<slug>.png'; a.click();
```

Move it out of `~/Downloads` into `~/Downloads/raskell-io.heros/` (the user's archive of sources), look at it, then hand
over to the `images` skill: `mise run hero <slug> ~/Downloads/raskell-io.heros/<slug>.png --badge top-right`, or the
review-card or post recipe from section 1. Look at the final PNG before reporting, and close the tab you opened.

## Lessons kept

- Uploading a hero the user liked keeps a series consistent far better than describing the style in words.
- Ask for no text in the picture; ChatGPT spells badly and the site adds captions itself.
- A 3:1 request sometimes comes back near 3:2. `mise run hero` crops to 3:1 around `--focus`, so check that the subject
  survives the crop, or ask ChatGPT for a wider version.
- A review card made in ChatGPT may redraw the book cover. That is fine for the card; the page header uses the real
  cover from `static/covers/reading/`.
- `mise run hero` refuses a slug without an article. For a picture that only goes with a post, run it against a
  temporary stub `content/articles/<name>.md` (title, date, `draft = true`), then delete the stub, the `.avif` and the
  cover it wrote, and move the PNG to `static/social/<name>.png`.
- To change a picture, ask in the same chat ("keep this picture exactly as it is, only one change: ..."). ChatGPT then
  edits the image instead of drawing a new one, so the composition holds. Language emblems (the Go gopher, Ferris, the
  Elixir drop, the WebAssembly square) work well this way, small and printed in the picture's own style, one per spot.
- ChatGPT shows its images as `blob:` URLs, which another tab cannot open. To show the user a picture before it is
  downloaded, click it: ChatGPT's own viewer opens full size, with earlier versions as thumbnails beside it. To open it
  in another browser, it has to be downloaded first (and that needs the user's yes).
