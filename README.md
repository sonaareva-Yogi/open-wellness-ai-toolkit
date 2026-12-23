# Open Wellness AI Toolkit

A small open-source bilingual wellness education application for English- and Tamil-speaking adults. The project supports personal reflection, not diagnosis, clinical decision-making or treatment.

**Status:** v0.1.0 initial implementation. The interface uses deterministic rules; no AI model is integrated. AI-assisted educational capabilities are a future proposal, not a current feature. No claims of usage, adoption, clinical validation, contributors or programme eligibility are made.

## Features

- Six-question wellness reflection covering sleep, food variety, hydration, movement, relaxation and social connection.
- Metric BMI calculation for adults aged 20+ who are not pregnant (height 90–275 cm; weight 25–450 kg). No BMI category, diet prescription or weight-loss target is assigned.
- Five-item daily habits count (0–5), not a medically validated score.
- Tamil/English language switching without losing current answers.
- Clear all answers; no database, cookies, accounts, storage, analytics, external scripts or health-data transmission.
- Responsive layout and native labelled form controls with keyboard access.

## Quick start

Download or clone the repository. Open `index.html` in a modern browser, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. No dependencies or API key are required.

To run unit tests, install Node.js 20 or later and run:

```sh
node --test core.test.js
node --check app.js
```

## File map

| File | Purpose |
| --- | --- |
| index.html | Tool interface and privacy-oriented browser policy |
| style.css | Responsive styling |
| core.js | Pure functions for calculations and assessment |
| app.js | Bilingual interface, validation and reset |
| core.test.js | Automated calculation and validation tests |
| PRIVACY.md | Privacy design and hosting caveats |
| CONTRIBUTING.md | Contribution process |
| LICENSE | MIT terms |

## Calculation and interpretation

BMI = weight in kg / (height in metres squared), displayed to two decimals. Reference: [CDC adult BMI calculator](https://www.cdc.gov/bmi/adult-calculator/). BMI alone cannot determine health and is not recommended here as a weight target.

Wellness reflection divides six responses into maintained habits and habits to reflect on. It is an original educational questionnaire and not a validated clinical instrument. The daily score counts checked items with equal weight, without judgement or health-risk classification. Users can adapt habits to their circumstances and medical advice.

## Safety

Educational information only. Do not use this tool to diagnose a disease, change medication, or replace medical advice. Seek qualified healthcare support for ongoing concerns and urgent care for emergencies. Do not enter or report identifying health information in public GitHub issues.

## Next steps

- Invite independent Tamil translation and accessibility review.
- Improve automated browser coverage and internationalization.
- Evaluate future AI-assisted educational features with explicit consent, independent medical review and privacy safeguards before connecting any model.

## License

MIT. See [LICENSE](LICENSE). This project is not affiliated with any healthcare service, AI provider or commercial supplement.

## Optional browser smoke test

With Playwright and Chromium installed in your development environment, run `node browser.test.cjs`. Set `CHROMIUM_PATH` to the Chromium binary if needed. The smoke-test script is supplied for future verification; it was not executed successfully in the initial build environment because the Chromium executable was unavailable. The nine core unit tests did run successfully.
