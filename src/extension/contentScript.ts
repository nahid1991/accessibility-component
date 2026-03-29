import "./extension.css";
import { translation } from "../components/Accessibility/Language";
import { Types } from "../components/Accessibility/types";
import {
  AccessibilityStore,
  createChromeStorageAdapter,
  hasAnyActiveFeature,
} from "../core/store";
import {
  HeadingData,
  collectHeadings,
  collectLinks,
} from "../core/pageStructure";

declare const chrome: any;

declare global {
  interface Window {
    __RAP_EXTENSION__?: {
      togglePanel: () => void;
      dispose: () => void;
      root: HTMLElement;
    };
  }
}

const ROOT_ID = "rap-ext-root";

type PageTab = "links" | "headings";

const featureOrder: Types[] = [
  Types.BIG_CURSOR,
  Types.HIGHLIGHT_LINK,
  Types.READING_MASK,
  Types.HIDE_IMAGE,
  Types.INCREASE_LETTER_SPACE,
  Types.INCREASE_LINE_HEIGHT,
  Types.DARK_CONTRAST,
  Types.LIGHT_CONTRAST,
  Types.INVERT_COLOR,
  Types.PAGE_STRUCTURE,
  Types.LEFT_ALIGN,
  Types.RIGHT_ALIGN,
  Types.LOW_SATURATION,
  Types.HIGH_SATURATION,
  Types.DESATURATE,
  Types.MAGNIFY,
];

const featureLabels: Record<Types, keyof (typeof translation)["en"]> = {
  [Types.BIG_CURSOR]: "bigCursor",
  [Types.READING_MASK]: "readingMask",
  [Types.HIGHLIGHT_LINK]: "highlightLink",
  [Types.HIDE_IMAGE]: "hideImage",
  [Types.INCREASE_LETTER_SPACE]: "increaseLetterSpace",
  [Types.INCREASE_LINE_HEIGHT]: "increaseLineHeight",
  [Types.DARK_CONTRAST]: "darkContrast",
  [Types.LIGHT_CONTRAST]: "lightContrast",
  [Types.INVERT_COLOR]: "invertColor",
  [Types.PAGE_STRUCTURE]: "pageStructure",
  [Types.LEFT_ALIGN]: "leftAlign",
  [Types.RIGHT_ALIGN]: "rightAlign",
  [Types.LOW_SATURATION]: "lowSaturation",
  [Types.HIGH_SATURATION]: "highSaturation",
  [Types.DESATURATE]: "desaturate",
  [Types.MAGNIFY]: "magnify",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderHeadingTree(headings: HeadingData[]): string {
  return headings
    .map((heading) => {
      return `<div class="rap-ext-heading">
        <span class="rap-ext-heading__tag">${escapeHtml(heading.tagName)}</span>
        <span>${escapeHtml(
          heading.innerText || heading.innerTexts.join(" "),
        )}</span>
        ${renderHeadingTree(heading.children)}
      </div>`;
    })
    .join("");
}

async function mountExtension(): Promise<void> {
  if (window.__RAP_EXTENSION__?.root?.isConnected) {
    window.__RAP_EXTENSION__.togglePanel();
    return;
  }

  const existingRoot = document.getElementById(ROOT_ID);
  if (existingRoot) {
    existingRoot.remove();
  }

  const root = document.createElement("div");
  root.id = ROOT_ID;
  document.body.appendChild(root);

  const store = new AccessibilityStore(
    {
      document,
      variant: "extension",
      maxFontSize: 24,
    },
    createChromeStorageAdapter(chrome.storage.local),
  );
  store.setScopeElement(document.body);

  let featureState = await store.init();
  let panelOpen = true;
  let pageStructureOpen = false;
  let pageTab: PageTab = "links";
  let mouseYPosition = Math.round(window.innerHeight / 2);
  let links: { href: string; text: string }[] = [];
  let headings: HeadingData[] = [];

  const handleMouseMove = (event: MouseEvent) => {
    mouseYPosition = event.clientY;
    if (featureState[Types.READING_MASK]) {
      render();
    }
  };

  document.addEventListener("mousemove", handleMouseMove);

  const openPageStructure = () => {
    links = collectLinks(document);
    headings = collectHeadings(document);
    pageStructureOpen = true;
    pageTab = "links";
    render();
  };

  const render = () => {
    const language = translation.en;
    const launcherOffset = panelOpen ? "340px" : "0";
    const readingMaskActive = featureState[Types.READING_MASK];
    const pageStructureHtml = pageStructureOpen
      ? `<div class="rap-ext-modal" data-role="modal-backdrop">
          <div class="rap-ext-modal__dialog" role="dialog" aria-modal="true" aria-label="${escapeHtml(
            language.pageStructure,
          )}">
            <div class="rap-ext-modal__header">
              <h2 class="rap-ext-panel__title">${escapeHtml(
                language.pageStructure,
              )}</h2>
              <button type="button" class="rap-ext-modal__close" data-action="close-page-structure" aria-label="Close">×</button>
            </div>
            <div class="rap-ext-modal__tabs">
              <button type="button" class="rap-ext-tab" data-action="tab-links" data-active="${
                pageTab === "links"
              }">${escapeHtml(language.links)}</button>
              <button type="button" class="rap-ext-tab" data-action="tab-headings" data-active="${
                pageTab === "headings"
              }">${escapeHtml(language.headings)}</button>
            </div>
            <div class="rap-ext-modal__content">
              ${
                pageTab === "links"
                  ? `<div class="rap-ext-list">${links
                      .map((link) => {
                        const label = link.text || link.href;
                        return `<a href="${escapeHtml(
                          link.href,
                        )}" target="_blank" rel="noreferrer">${escapeHtml(
                          label,
                        )}</a>`;
                      })
                      .join("")}</div>`
                  : `<div class="rap-ext-list">${renderHeadingTree(
                      headings,
                    )}</div>`
              }
            </div>
          </div>
        </div>`
      : "";

    const featureButtons = featureOrder
      .map((feature) => {
        const active = featureState[feature];
        const label = language[featureLabels[feature]];
        return `<button type="button" class="rap-ext-feature" data-feature="${feature}" data-active="${active}">
          <span class="rap-ext-feature__label">${escapeHtml(label)}</span>
          <span class="rap-ext-feature__state">${active ? "On" : "Off"}</span>
        </button>`;
      })
      .join("");

    root.innerHTML = `
      <button type="button" class="rap-ext-launcher" style="left:${launcherOffset}" data-action="toggle-panel" aria-label="${escapeHtml(
        language.accessibilityMenu,
      )}">♿</button>
      ${
        panelOpen
          ? `<aside class="rap-ext-panel" aria-label="${escapeHtml(
              language.accessibilityMenu,
            )}">
            <div class="rap-ext-panel__header">
              <h1 class="rap-ext-panel__title">${escapeHtml(
                language.accessibilityMenu,
              )}</h1>
              <button type="button" class="rap-ext-reset" data-action="reset" ${
                !hasAnyActiveFeature(featureState) ? "disabled" : ""
              }>${escapeHtml(language.reset)}</button>
            </div>
            <div class="rap-ext-grid">${featureButtons}</div>
          </aside>`
          : ""
      }
      ${
        readingMaskActive
          ? `<div class="rap-ext-mask" style="top:0;height:${Math.max(
              mouseYPosition - 50,
              0,
            )}px"></div>
             <div class="rap-ext-mask" style="top:${Math.max(
               mouseYPosition + 50,
               0,
             )}px;bottom:0"></div>`
          : ""
      }
      ${pageStructureHtml}
    `;

    root.querySelectorAll<HTMLElement>("[data-feature]").forEach((button) => {
      button.addEventListener("click", () => {
        const feature = button.dataset.feature as Types;
        if (feature === Types.PAGE_STRUCTURE) {
          openPageStructure();
          return;
        }

        void store.toggle(feature);
      });
    });

    root
      .querySelector<HTMLElement>("[data-action='toggle-panel']")
      ?.addEventListener("click", () => {
        panelOpen = !panelOpen;
        render();
      });

    root
      .querySelector<HTMLElement>("[data-action='reset']")
      ?.addEventListener("click", () => {
        pageStructureOpen = false;
        void store.reset();
      });

    root
      .querySelector<HTMLElement>("[data-action='close-page-structure']")
      ?.addEventListener("click", () => {
        pageStructureOpen = false;
        render();
      });

    root
      .querySelector<HTMLElement>("[data-action='tab-links']")
      ?.addEventListener("click", () => {
        pageTab = "links";
        render();
      });

    root
      .querySelector<HTMLElement>("[data-action='tab-headings']")
      ?.addEventListener("click", () => {
        pageTab = "headings";
        render();
      });

    root
      .querySelector<HTMLElement>("[data-role='modal-backdrop']")
      ?.addEventListener("click", (event) => {
        if (event.target === event.currentTarget) {
          pageStructureOpen = false;
          render();
        }
      });
  };

  const unsubscribe = store.subscribe((nextState) => {
    featureState = nextState;
    render();
  });

  render();

  window.__RAP_EXTENSION__ = {
    togglePanel() {
      panelOpen = !panelOpen;
      render();
    },
    dispose() {
      unsubscribe();
      document.removeEventListener("mousemove", handleMouseMove);
      store.destroy();
      root.remove();
      delete window.__RAP_EXTENSION__;
    },
    root,
  };
}

void mountExtension();
