export interface HeadingData {
  tagName: string;
  innerText: string;
  innerTexts: string[];
  children: HeadingData[];
}

function getTextContent(element: Element): string {
  let text = "";
  element.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      text += node.textContent || "";
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      text += getTextContent(node as Element);
    }
  });
  return text.trim();
}

export function collectLinks(
  targetDocument: Document,
): { href: string; text: string }[] {
  return Array.from(targetDocument.querySelectorAll("a")).reduce<
    { href: string; text: string }[]
  >((links, link) => {
    const href = link.getAttribute("href");
    if (!href) {
      return links;
    }

    links.push({ href, text: getTextContent(link) });
    return links;
  }, []);
}

function getHeadingData(node: HTMLElement): HeadingData {
  const nodeData: HeadingData = {
    tagName: node.tagName.toLowerCase(),
    innerText: node.innerText || node.textContent?.trim() || "",
    innerTexts: [],
    children: [],
  };

  for (const childNode of Array.from(node.childNodes)) {
    if (childNode.nodeType === Node.ELEMENT_NODE) {
      const element = childNode as HTMLElement;
      if (/^H\d$/.test(element.tagName)) {
        nodeData.children.push(getHeadingData(element));
      } else {
        nodeData.children = nodeData.children.concat(
          getHeadingData(element).children,
        );
      }
      continue;
    }

    if (childNode.nodeType === Node.TEXT_NODE) {
      const textContent = childNode.textContent?.trim() || "";
      if (textContent) {
        nodeData.innerTexts.push(textContent);
      }
    }
  }

  return nodeData;
}

export function collectHeadings(targetDocument: Document): HeadingData[] {
  return Array.from(
    targetDocument.querySelectorAll("h1, h2, h3, h4, h5, h6"),
  ).map((heading) => getHeadingData(heading as HTMLElement));
}
