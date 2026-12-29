# About this site

How the portfolio at **[ivot7.github.io/IvoT7](https://ivot7.github.io/IvoT7/)** is built, and how to change it.

## What's on the site

- **Hero**: press the sun to switch between day and dusk.
- **Work**: the KLIG business system, with a small stockroom you can run yourself; ViralNet, an epidemic simulator built with Konstantin Pandilovski; FinKompas, my team's entry for the NBRM hackathon; and the SEMOS Education website.
- **About**: who I am and what I'm looking for.
- **Services**: pick one and the contact message is started for you.
- **Skills**: filter them by the project they were used in.
- **Contact**: email address, LinkedIn and GitHub links, and a message form that opens your email app.

## Built with

- Plain **HTML, CSS and JavaScript**, with no frameworks and no build step
- **Geologica** typeface, self-hosted in `fonts/` (SIL Open Font License)
- Responsive layout with CSS Grid, Flexbox and fluid type
- Accessible by default: skip link, visible keyboard focus, labelled form fields, and reduced motion respected
- Hosted for free on **GitHub Pages**

## Project structure

```
IvoT7/
├── index.html        page content
├── style.css         all styling (colours and type sizes are at the top)
├── script.js         day/dusk sun, stock demo, skill filter, contact form
├── cv.html           source of the CV
├── Ivo-Sardzoski-Teovski-CV.pdf    the CV the site links to
├── Ivo-Sardzovski-Teovski-CV.pdf   same PDF under the old name, so old links still work
├── favicon.svg       browser tab icon
├── docs/             this guide
├── fonts/            Geologica font files and licence
└── images/           photos and social preview image
```

## Run it locally

No install needed. Either open `index.html` in a browser, or serve the folder so the fonts load the same way they do online:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Update the live site

The site is published by GitHub Pages from the `main` branch. Any change that reaches `main` goes live in about 1–2 minutes:

```bash
git add .
git commit -m "Describe your change"
git push
```

## Update the CV

Edit `cv.html`, open it in Chrome and print it to PDF (A4, no margins, background graphics on). Save it under both PDF names above.
