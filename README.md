# Yuliya Patotskaya — Artist Website

A static, Git-ready artist portfolio and artwork enquiry site. It uses plain HTML, CSS and JavaScript; there is no build step, CMS, analytics, cookie banner or payment processor.

## Preview locally

Open `index.html` in a browser. For local hosting, run `python3 -m http.server 8000` from this folder and visit `http://localhost:8000`.

## Publish

Upload the contents of this folder to a Git repository. The site can be hosted on GitHub Pages or Cloudflare Pages as a static site. Point the domain only after choosing the host and following that host's DNS instructions.

## Editing artworks

- Artwork and collection content is in `script.js` in the `collections` array.
- Place new artwork image files under `assets/<collection-slug>/` and update their relative paths in `script.js`.
- Each artwork currently says “Price and availability on request” and uses an email enquiry link. Replace this when you confirm the sales process, prices and availability.
- The current collection pages are `Planant`, `PRANA`, `Horizon Obsession`, `/ESPACES/CONNEXIONS/`, `There`, and `Embodiment`. The `There` grouping is provisional because those files arrived with the `/ESPACES/CONNEXIONS/` batch but are labelled separately in the portfolio.
- `Thrill in the Fog` and selected works in `Horizon Obsession` and `/ESPACES/CONNEXIONS/` use information from the portfolio. Other artwork titles, sizes, years, prices and availability should be filled in from your records.
- The exhibitions section includes the 2026 Galerie Éphémère show in Saint-Maur-des-Fossés and the November 2026 group exhibition in Paris.

## Contact and privacy

The enquiry links use the email from your portfolio. The site does not send information to a server and collects no visitor data.
