import test from "node:test";
import assert from "node:assert/strict";
import { pageSource } from "./pageSource.mjs";

test("all eight localized comparisons explain the paid coach analysis distinctly", async () => {
  const {copy,source} = await pageSource("ai-skidanalys");
  for (const locale of ["sv","en","no","da","fi","de","fr","nl"]) {
    const [,free,paid] = copy[locale].comparison.rows[1];
    assert.notEqual(free,paid,locale);
    assert.ok(paid.includes("+"),locale);
    assert.ok(copy[locale].pricing.body.includes("30"),locale);
    assert.doesNotMatch(copy[locale].howBody1,/pressure distribution|tryckfördelning|trykkfordeling|trykfordeling|painonjakauma|Druckverteilung|répartition de la pression|drukverdeling/i,locale);
    assert.doesNotMatch(copy[locale].howBody1,/frame by frame|bild för bild|bilde for bilde|billede for billede|kuva kuv alta|Bild für Bild|image par image|beeld voor beeld/i,locale);
  }
  assert.match(source,/<CTABanner/);
});