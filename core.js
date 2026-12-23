/* Pure, deterministic functions shared by the interface and automated tests. */
(function (root) {
  'use strict';
  function bmi(heightCm, weightKg) {
    const h = Number(heightCm), w = Number(weightKg);
    if (!String(heightCm ?? '').trim() || !String(weightKg ?? '').trim() ||
        !Number.isFinite(h) || !Number.isFinite(w) || h < 90 || h > 275 || w < 25 || w > 450) {
      throw new RangeError('Enter height 90–275 cm and weight 25–450 kg.');
    }
    if (typeof heightCm === 'boolean' || typeof weightKg === 'boolean') throw new TypeError('Numbers required');
    return Math.round((w / (h / 100) ** 2) * 100) / 100;
  }
  function dailyScore(answers) {
    if (!Array.isArray(answers) || answers.length !== 5 ||
        Array.from(answers).some(x => typeof x !== 'boolean')) throw new TypeError('Five yes/no answers required.');
    return answers.filter(Boolean).length;
  }
  function wellnessAssessment(answers) {
    if (!Array.isArray(answers) || answers.length !== 6 ||
        Array.from(answers).some(x => !['usually', 'sometimes', 'rarely'].includes(x))) {
      throw new TypeError('Six valid responses required.');
    }
    return {
      strengths: answers.map((x, i) => x === 'usually' ? i : -1).filter(i => i >= 0),
      focus: answers.map((x, i) => x !== 'usually' ? i : -1).filter(i => i >= 0)
    };
  }
  const api = Object.freeze({bmi, dailyScore, wellnessAssessment});
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Wellness = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
