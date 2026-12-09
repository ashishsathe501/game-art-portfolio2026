# Ashish Sathe · Game art portfolio

Open `index.html` in a browser. Under **Portfolio**, choose one of four artwork covers to open its category. The **Level Art** category groups seven projects under Unreal Engine, Unity, and Roblox Studio. The homepage biography links to the CV details in `about.html#experience`; review the upcoming project wording and partner credit before publishing. The site loads from the local folder with no install, build step, or tracking. Contact links launch the relevant app or open LinkedIn. The eleven projects added from the compiled SuperGaming PowerPoint are linked in the same Portfolio section.

## Review before going live

1. Review the bio and role preferences in `index.html`.
2. Review whether to keep the remaining phone number on the public site or use email and LinkedIn only.
3. Confirm the game and scene names, asset permissions, and team/studio credits before publication. `fallen.html` credits Ashish’s leadership, art direction, and production support as stated in the supplied case-study deck; it does not claim individual ownership of the map’s assets.
4. The Fallen page uses approved presentation crops from `Fallen - Level Art Case Study - Team Leadership.pptx`. Final Unity captures and Unreal pre-production studies are distinct. The on-page mood board uses selected unbranded panels from the original third-party Apex Legends reference collage, whose source is preserved in the case-study deck. The older `assets/fallen-*.webp` vizdev frames remain local for reference and are not shown on the case-study page.
5. When the review is complete, remove the `noindex, nofollow` meta tags from all HTML files (if you want search engines to index the public site). Upload the HTML files, `styles.css`, `bell.css`, `work.css`, `ui-work.css`, `categories.css`, `gallery.js`, and the `assets/` folder to a static host of your choice. `noindex` is not access control; don't upload unapproved content, even to a staging URL without authentication.

## Editing

- `index.html`: original hero, bio, and contact, with four category covers under Portfolio.
- `level-art.html#level-art-roblox`: Roblox Studio projects built for mobile and PC. `roblox-work.html` redirects here. The project pages are `roblox-oasis.html` and `roblox-starfall.html`. Both separate Ashish’s art direction and level art support from the team’s level layout and 3D assets. Starfall uses the four replacement captures (449–452) from `Downloads/Roblox Work/Starfall 1v1 tdm`. The Prime Rush Fallen case study is separate.
- `fallen.html`: Prime Rush case study and image captions.
- `jade-valley.html`: Unreal Engine environment project; `bell.css` styles the chapter and its gallery entry. `where-the-bell-fell-silent.html` forwards old links to the new page.
- `assets/bell-*.webp`: optimized images from `HighresScreenshot00002.png` and `HighresScreenshot00004.png`. Review their publication permissions with the rest of the portfolio.
- `styles.css`: layout, colors, typography, responsive rules.
- `gallery.js`: image viewer; when JavaScript is off, artwork links still open the image directly.

To add another project, duplicate `fallen.html` under a new filename, replace its artwork and project text, then add a project card to the appropriate category page. Keep `data-gallery` on each image link and set a short `data-view-title` for the image viewer.

## SuperGaming work added from PowerPoint

- `index.html` links each category and its project pages. `work.css` extends the original design for these cards and galleries. Fallen has one Level Art entry and a separate HUD example in Game UI; Jade Valley is a separate environment project.
- `assets/supergaming/` contains the original embedded artwork converted for the browser and the embedded Rift MP4. The site uses individual art, not slide screenshots. Images on the work index have smaller cover copies.
- Before publishing, review credits, permissions and the content visible within development captures. Where the deck gives no role or release status, the website doesn't infer one. Keep the existing Favela asset-team and Rift VFX credits with the artwork.

The four category pages are `level-art.html`, `gameplay-visual-development.html`, `concept-art.html`, and `game-ui.html`. Portfolio category covers are in `assets/category-covers/`; original project artwork and captions remain on the project pages.
