# Ali Naghi Nezhad — Personal Portfolio (`AliNaghiNezhad.github.io`)

A clean, lightweight, al-folio-inspired static portfolio website built for **GitHub Pages** with **zero build step** (pure HTML, CSS, and vanilla JavaScript).

## Pages

- `index.html` — About page with portrait, bio, Saipa Press & IUST highlights, and social links (Email, GitHub, LinkedIn, Telegram)
- `projects/` — 20 projects grouped into Featured (`Pars RAG API`, `Pars RAG Web`, `Doratou`, `Apartment Manager (BMS)`, `Django Social Media`, `Rastin RTL`), Backend/Desktop/Apps, and University & Systems, plus individual detail pages
- `repositories/` — GitHub stats cards (light/dark) + searchable/filterable grid of all 20 public project repositories
- `cv/` — Printable CV with Experience, Education (Sep 2023–Present), Selected Projects, Skills, Interests, and Languages
- `teaching/` — Teaching Assistantships at IUST (Compiler Design, Database Systems Design, Algorithm Design)

## How to Publish on GitHub Pages

1. Create a **public** repository on GitHub named **`AliNaghiNezhad.github.io`**.
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/AliNaghiNezhad/AliNaghiNezhad.github.io.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages → Source**, choose **Deploy from a branch** → `main` / `(root)`, and click **Save**.
4. Your site will go live at **`https://alinaghinezhad.github.io/`**.
