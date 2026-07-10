# SAKURA — An Ink & Bloom Atelier

A scrollytelling site for a fictional Kyoto atelier, built like a hand-painted scroll: sumi-e ink brushwork, watercolor blossom, washi paper grain, and a petal engine that reacts as you read.

**Live demo:** https://971jawad.github.io/sakura-atelier/

## Features

- Every illustration is **original, hand-coded SVG** — the plum branch, the garden bridge, the misted temple, and the ink cat are drawn with paths and organic-edge filters (`feTurbulence` + `feDisplacementMap`), not images.
- A canvas **petal engine**: petals drift with per-petal sway and spin, a gust blows through when "The wind turns the page" enters view, and clicking the cat shakes a burst of petals loose.
- Ink-wash scroll reveals (blur → sharp), parallax on the framed panels, a blinking cat with a swaying tail, and a dark lantern-lit finale.
- Fully responsive, keyboard accessible (the cat is a focusable button), and `prefers-reduced-motion` aware — the whole experience stays readable with motion off.

## Design notes

- **Type:** Cormorant Garamond for the Latin voice, Noto Serif JP for kanji; letterspaced caps for wayfinding.
- **Palette:** washi paper `#f4efe4`, sumi ink `#201a15`, vermillion seal `#b3312e`, blossom pinks — a dominant paper tone with one sharp red accent.
- **Motion:** everything moves like paper and wind — slow reveals, decaying gusts, nothing bounces.

## Tech

Vanilla HTML/CSS/JS. No frameworks, no build step, no image assets — the only external resource is Google Fonts.

## Run locally

Open `index.html` in a browser, or:

```
python -m http.server
```

## Contact

Questions or ideas: **971jawadahmed@gmail.com**

Built by **Jawad Ahmed** — [github.com/971jawad](https://github.com/971jawad)
