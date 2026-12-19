# Design sources

The homepage adapts the actual Jekyll source of
[sylee0520/sylee0520.github.io](https://github.com/sylee0520/sylee0520.github.io),
revision `25e0aaaee12095a705e31cc9abb6566059059dcf`.
That repository credits Junmo Kang's template.

Source files reviewed and adapted:

- `_layouts/default.html`: profile header, three/nine column grid, footer, and font stack.
- `index.html`: section layout, education entries, publication list, resource buttons, and Vitæ.
- `_data/main_info.yaml`, `_data/publications.yaml`, `_data/experience.yaml`: data-driven rendering.
- `libs/custom/my_css.css`: retained as the base of `assets/css/academic.css`, followed by local additions.
- `libs/external/timeline.css`: retained in `assets/css/timeline.css`; an invalid media query was removed and responsive overrides were added.

The reference author's personal information, images, résumé, and analytics are not included.

## Bundled libraries

- [Skeleton 2.0.4](https://github.com/dhg/Skeleton): `assets/vendor/skeleton/skeleton.css`, copyright 2014 Dave Gamache, MIT license.
- [Normalize.css 3.0.2](https://github.com/necolas/normalize.css/tree/3.0.2): `assets/vendor/skeleton/normalize.css`, MIT license.
- [Font Awesome 4.7.0](https://fontawesome.com/v4/license/): CSS under MIT, font under SIL OFL 1.1. Only the WOFF2 font is bundled.
- [Academicons 1.8.6](https://github.com/jpswalsh/academicons): stylesheet and fonts copied directly from the reference repository into `assets/vendor/academicons/`, CSS under MIT, fonts under SIL OFL 1.1. Original license headers are retained.
- [Raleway](https://fonts.google.com/specimen/Raleway): loaded through Google Fonts, SIL OFL 1.1.

Original library copyright and license notices are preserved in the source files.
The repository's existing `LICENSE` applies to the original Academic Pages theme files.

## WebVariants project page

The project page uses original HTML, CSS, and JavaScript. Its presentation was informed by the supplied examples:

- [Right Advice, Wrong Reasons](https://github.com/dbsltm/dbsltm.github.io/tree/main/project/right-advice-wrong-reasons)
- [FleetAlign](https://wyjeong.github.io/fleetalign/)
- [SitCom](https://heeseungyun.com/SitCom/)
- [ScholarCatalyst](https://github.com/ohmyksh/ohmyksh.github.io/tree/main/project/ScholarCatalyst)
- [Science Slop Index](https://scientific-slop-demo.onrender.com/)

The overview and experiment plots come from Figures 2–4 of the author-provided WebVariants manuscript. Numerical results come from Tables 1 and 15, Section 4.4 and Figures 1 and 7. The editable metric examples are illustrative, and the discussion also summarizes Sections 3–5. No images or scripts from the example project pages are bundled.
The project page loads [Inter](https://fonts.google.com/specimen/Inter) through Google Fonts (SIL OFL 1.1).
