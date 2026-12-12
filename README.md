# AFTERGLOW — A Three-Chapter Visual Novel

AFTERGLOW is a single-character, fourth-wall-breaking visual novel. Ahmed is the only fictional character shown or heard. Afnan is mentioned only as the person who designed him. The real player exists in the story only through dialogue choices; no player avatar or second character is depicted.

## Play locally

### Desktop Chrome
1. Extract `AFTERGLOW_Complete_Project.zip`.
2. Open the `AFTERGLOW` folder.
3. Open `index.html` in Chrome.
4. Select **Begin story**.

The game uses local HTML, CSS, JavaScript and image files. It makes no network requests and requires no installation, build step or server on desktop.

### Android Chrome
1. Extract the ZIP with your file manager.
2. Open the extracted folder and tap `index.html`.
3. Choose Chrome if prompted.

Android versions and file managers differ in how they permit a local HTML file to load sibling files. If Chrome blocks local images or scripts when opened with `file://`, use an offline local-file viewer that supports relative assets. No internet connection is needed once the project files are available.

## Controls
- Tap **CONTINUE** or press Space/Enter to advance dialogue.
- Select one of the dialogue choices when Ahmed asks a question.
- **HISTORY** opens the conversation log.
- **RESTART** begins again and clears the current run after confirmation.
- **MENU** returns to the title screen.
- **CONTINUE** on the title screen resumes a saved run when browser storage is available.

## Story and branching

- **Chapter 01 — The Garden:** Ahmed's first direct conversation with the player.
- **Chapter 02 — Last Train:** a more reflective encounter that remembers earlier answers.
- **Chapter 03 — Night Market:** callbacks, identity, and the final question.

Choices accumulate warm, playful, reflective, curious and calm traits. They also set named story flags used by later dialogue variants. The ending is selected from the accumulated interaction style: **A Familiar Face**, **The Unexpected Conversation**, or **A Quiet Memory**.

## Project structure

```text
AFTERGLOW/
├── index.html
├── README.md
├── css/style.css
├── js/game.js
├── js/story.js
├── assets/
│   ├── backgrounds/
│   └── characters/ahmed/
└── documentation/
```

## Artwork status and honest limitations

The seven existing Ahmed transparent PNG expression assets have been preserved. The game switches among the approved neutral, gentle-smile, surprised, confused, annoyed and embarrassed portraits. A subtle idle motion and expression crossfade are applied in the interface.

The three chapter backgrounds are local and distinct. The night-market background contains distant crowd silhouettes in the environment artwork; they are background scenery, not speaking or interactive characters. If the strict visual rule is interpreted as forbidding even distant environmental crowd silhouettes, that background needs a clean empty-market replacement.

**Chapter outfit limitation:** the current approved Ahmed portrait set contains the black-hoodie design only. The chapter script and scene presentation identify the intended grey-jacket and olive-overshirt wardrobe changes, but matching transparent sprites for those two outfits have not yet been created. The game deliberately reuses the approved portrait rather than fabricating a different face or claiming those outfit assets exist.

The art is detailed anime/pixel-art-inspired illustration, not hand-authored low-resolution pixel art. No claim is made that the two missing outfit sprites or a strict pixel-art redraw have been completed.

## Technical notes

- Plain HTML/CSS/JavaScript; no frameworks or external libraries.
- No remote fonts, CDNs, APIs or network calls.
- Save data uses browser `localStorage` when permitted; the story remains playable if storage is unavailable.
- All dialogue and branching data live in `js/story.js`; the engine is in `js/game.js`.
