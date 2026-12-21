import test from "node:test";
import assert from "node:assert/strict";
import { pageSource } from "./pageSource.mjs";
import { loadTs } from "./loadTs.mjs";
import { resolve } from "node:path";
const { copy, source } = await pageSource("ai-skidanalys");
const { buildAppLink } = await loadTs(resolve("lib/appLinks.ts"));
const expected = {
  sv: "Skapa familjekonto", en: "Create a family account",
  no: "Opprett familiekonto", da: "Opret familiekonto",
  fi: "Luo perhetili", de: "Familienkonto erstellen",
  fr: "Créer un compte familial", nl: "Gezinsaccount aanmaken",
};
const family = source.match(/createAccount:\s*"([^"]+)"/)?.[1];
assert.ok(family);
for (const [locale, text] of Object.entries(expected)) {
  test(locale + " labels the family destination precisely", () => {
    assert.equal(copy[locale].secondaryCta, text);
    const url = new URL(buildAppLink(family, {search:"?utm_campaign=fixture",locale,slug:"ai-skidanalys",placement:"analysis_landing"}));
    assert.equal(url.pathname, "/auth");
    assert.equal(url.searchParams.get("mode"), "signup");
    assert.equal(url.searchParams.get("redirect"), "/family");
    assert.equal(url.searchParams.get("checkout"), null);
    assert.equal(url.searchParams.get("utm_campaign"), "fixture");
    assert.equal(url.searchParams.get("blog_locale"), locale);
    assert.equal(url.searchParams.get("lang"), locale === "nl" ? "en" : locale);
  });
}
test("existing tracked links still pair the family label and destination", () => {
  assert.match(source, /<InlineCTA url=\{productUrls\.createAccount\} placement="analysis_landing"[\s\S]*?\{copy\.secondaryCta\}/);
});

