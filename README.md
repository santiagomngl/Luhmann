# Zettelkasten method: interactive presentation app

A single-page web app that walks an audience through Niklas Luhmann's Zettelkasten method, using meeting notes as the raw material.

Open `index.html` in any browser. It needs no build step and no server.

## The three steps

1. **Mechanical branching**: paste or open the meeting notes and press *Atomize*. The text is split into one-thought cards with Luhmann addresses (`1`, `1a`, `1a1`, …). Tap a card to read it. Titles and text can be edited in place, and `+ Branch` / `+ Continue` add cards at the right address. The *Branches* view shows the tree.
2. **Cross-links across branches**: open a card and write the address of a related card at its end (e.g. `→ 3b`), or use *Pick on the board*. Add a "because…" line. Linked cards get a shared colour and threads are drawn between them. The *Map* view shows branches and cross-links together.
3. **The keyword index**: create keywords that point to one or a few entry cards, and write down what you noticed when you saw the connection. The register lists keywords A–Z. Each keyword shows the trail its entry cards lead to.

Use ← / → (or the top bar) to move between steps.

## Data

Everything is saved in the browser's local storage on the presenting machine. Use **More → Back up this board** to save the cards, links and keywords as JSON, and **Restore from a backup** to load them again.

To ship the meeting notes as the default source, paste them into `PRESET_SOURCE` near the top of the script in `index.html`.
