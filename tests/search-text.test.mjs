import test from "node:test";
import assert from "node:assert/strict";
import { plainText } from "../lib/search/text.mjs";

test("normalizes nested provider values without assuming strings", () => {
  assert.equal(plainText(["NASA", 2026, true, { label: "Moon" }]), "NASA 2026 true Moon");
});

test("removes markup and decodes common and numeric HTML entities", () => {
  assert.equal(plainText("<p>Moon &amp; Mars &#128512;</p>"), "Moon & Mars 😀");
});

test("unwraps CDATA while preserving its text", () => {
  assert.equal(plainText("<![CDATA[<b>Research</b>]]>"), "Research");
});

test("ignores nullish values and invalid Unicode code points", () => {
  assert.equal(plainText([null, undefined, "A&#1114112;B&#55296;C"]), "ABC");
});
