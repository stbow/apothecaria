# Apothecaria

## File Structure

| Apothecaria
  |--journal/
    |--index.html
    |--SEASON-WK.html
  |--templates/
    |--week-template
    |--card templates
  |--index.html
  |--character.html
  |--patients.html
  |--recipes.html
  |--site.js
  |--styles.css

## Usage

### stamps

classes = active, treated, missed

## sass structure

styles/
├── main.scss
├── _colors.scss  ← root, seasons, card paper, desk text
├── _fonts.scss
├── page-setup/
│   ├── _desk.scss ← header, body
│   ├── _text.scss ← h2–h6, a, hr, tags, travel
│   └── _paper.scss ← page, stitch
├── navigation/
│   ├── _ribbons.scss
│   ├── _pager.scss ← includes .pager-off
│   └── _index-page.scss
└── cards/
    ├── _card-helper.scss ← mixin for removing the header background
    ├── _recipe.scss ← includes the tape
    ├── _patient.scss ← includes the pin and stamps
    ├── _status.scss
    └── _forage-list.scss
