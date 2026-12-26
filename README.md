# The Last Train

A story told in scenes.

Read it: https://savanthchandra.github.io/the-last-train/

The story text is in `scenes.json`; `index.html` is the page that shows it. To change the story, edit `scenes.json` and push.

## Choices

Lines like `- A. Go home.` in a scene become buttons. The story stops there until the reader picks one.

- `If A` starts the part shown only for answer A (`If B`, `If C` work the same way).
- `If the player previously selected option B in Scene 9` uses an earlier answer.
- `Otherwise` starts the part shown when the `If` above it was not true.
- `End if` marks where every path joins again. Readers never see it. Leave it out if the paths run to the end of the scene.
