// Verify the production build without opening a browser.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

for (const route of ["works", "fr/projets"]) {
  const works = readFileSync(".next/server/app/" + route + ".html", "utf8");
  const selected = ["aurelle", "varenne", "orves"];
  const further = ["studio-vale", "thornfield-woods", "clientos", "vesper", "jouci", "mindcare"];
  const [first, second] = works.split('<section id="further-works"');
  const slugs = html => [...html.matchAll(/<article id="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(slugs(first), selected);
  assert.deepEqual(slugs(second), further);
  assert.doesNotMatch(works, /work-room|View collection|Voir la collection/);
  assert.equal(works.match(/class="work-controls"/g)?.length, selected.length + further.length);
  assert.equal(works.match(/class="work-visit" href="https:[^"]+" target="_blank" rel="noopener noreferrer"/g)?.length, further.length);
  for (const [, body] of works.matchAll(/<article [^>]*>(.*?)<\/article>/gs)) {
    assert.equal(body.match(/<img /g)?.length, 1);
    assert.equal(body.match(/<button /g)?.length, 2);
  }
  assert.doesNotMatch(works, /<img [^>]*%2Fwork%2F/i);
}
