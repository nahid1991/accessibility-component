import { beforeEach, describe, expect, it } from "vitest";

import { collectHeadings, collectLinks } from "./pageStructure";

describe("pageStructure helpers", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("collects links with nested text content", () => {
    document.body.innerHTML = `
      <a href="/one">Plain link</a>
      <a href="/two"><span>Nested</span> label</a>
      <a>No href</a>
    `;

    expect(collectLinks(document)).toEqual([
      { href: "/one", text: "Plain link" },
      { href: "/two", text: "Nested label" },
    ]);
  });

  it("collects headings in document order with text content", () => {
    document.body.innerHTML = `
      <h1>Main <span>Title</span></h1>
      <section>
        <h2>Section heading</h2>
      </section>
    `;

    expect(collectHeadings(document)).toEqual([
      {
        tagName: "h1",
        innerText: "Main Title",
        innerTexts: ["Main"],
        children: [],
      },
      {
        tagName: "h2",
        innerText: "Section heading",
        innerTexts: ["Section heading"],
        children: [],
      },
    ]);
  });
});
