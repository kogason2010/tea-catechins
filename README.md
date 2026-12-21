# Tea Leaf Catechins

Compare two green tea cultivars by HPLC–PDA on the Nexera X3.

[Open the study in the library](https://kogason2010.github.io/notes/tea-catechins/) · [Source publication L583A](https://www.shimadzu.com/an/sites/shimadzu.com.an/files/pim/pim_document_file/applications/application_note/13995/an_l583_en.pdf)

An independent educational companion to Shimadzu Application News. This project is unaffiliated with Shimadzu Corporation.

## Explore

- Drag through the 30 min gradient or jump to either side of the wash. Time, solvent composition and delivered volume update together. The graph follows the pump program.
- Filter ten catechins and caffeine by PDA wavelength. Select a target to compare leaf content, then check the calibration range in µg/mL, R² and repeatability. A result below LLOQ is never converted to zero.
- Move the blend slider to change the leaf proportions by mass. For a Benifuuki mass fraction f the calculation is (1 − f) × Yabukita + f × Benifuuki. Only targets quantified in both samples are included. These are modeled leaf values, with no assumption about extraction into a drink.

The source is M. Kawashima, Shimadzu L583A, Tables 1–5. The EGCG calibration R² is 0.9993 in Table 3.

## Run locally

Open `index.html` directly or run `python -m http.server 8000` in this folder. The study has no build step. Three.js and its MIT license are in `vendor/`. The original publication opens separately.

- **Tour** plays from the current chapter. **Loop** visits every chapter and selected examples, then repeats. Use **D** for Tour, **L** for Loop and **Escape** to stop.
- Drag the specimen or use the arrow keys while it has focus. Use **Home** to reset its pose. Reduced motion and an icon fallback for browsers without WebGL are supported.
- Run `node --test tests/study.test.mjs` to check the data and controls.

The [portfolio](https://github.com/kogason2010/kogason2010.github.io) bundles this repository under `os/apps/tea-catechins/`. Make source edits here. The portfolio's app sync copies the published files from the default branch.
