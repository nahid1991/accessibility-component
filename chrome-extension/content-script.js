(function () {
  'use strict';

  function styleInject(css, ref) {
    if ( ref === void 0 ) ref = {};
    var insertAt = ref.insertAt;

    if (!css || typeof document === 'undefined') { return; }

    var head = document.head || document.getElementsByTagName('head')[0];
    var style = document.createElement('style');
    style.type = 'text/css';

    if (insertAt === 'top') {
      if (head.firstChild) {
        head.insertBefore(style, head.firstChild);
      } else {
        head.appendChild(style);
      }
    } else {
      head.appendChild(style);
    }

    if (style.styleSheet) {
      style.styleSheet.cssText = css;
    } else {
      style.appendChild(document.createTextNode(css));
    }
  }

  var css_248z = "body.rap-ext-body-dark-contrast > :not(#rap-ext-root),\nbody.rap-ext-body-dark-contrast > :not(#rap-ext-root) * {\n  background-color: #000 !important;\n  color: #fff !important;\n}\n\nbody.rap-ext-body-light-contrast > :not(#rap-ext-root),\nbody.rap-ext-body-light-contrast > :not(#rap-ext-root) * {\n  background-color: #fff !important;\n  color: #000 !important;\n}\n\nbody.rap-ext-body-invert-color > :not(#rap-ext-root) {\n  filter: invert(100%) !important;\n  -webkit-filter: invert(100%) !important;\n}\n\nbody.rap-ext-effect-cursor > :not(#rap-ext-root),\nbody.rap-ext-effect-cursor > :not(#rap-ext-root) * {\n  cursor: url(https://cdn.userway.org/widgetapp/images/arrow_w.svg), auto !important;\n}\n\nbody.rap-ext-effect-highlight-link > :not(#rap-ext-root) a {\n  background-color: #000 !important;\n  color: #fff !important;\n}\n\nbody.rap-ext-effect-hide-image > :not(#rap-ext-root),\nbody.rap-ext-effect-hide-image > :not(#rap-ext-root) * {\n  background-image: none !important;\n}\n\nbody.rap-ext-effect-hide-image > :not(#rap-ext-root) img {\n  opacity: 0 !important;\n}\n\nbody.rap-ext-effect-increased-letter-space > :not(#rap-ext-root),\nbody.rap-ext-effect-increased-letter-space > :not(#rap-ext-root) * {\n  letter-spacing: 0.35rem !important;\n}\n\nbody.rap-ext-effect-increased-line-height > :not(#rap-ext-root),\nbody.rap-ext-effect-increased-line-height > :not(#rap-ext-root) * {\n  line-height: 2.2 !important;\n}\n\nbody.rap-ext-effect-left-align > :not(#rap-ext-root),\nbody.rap-ext-effect-left-align > :not(#rap-ext-root) * {\n  text-align: left !important;\n}\n\nbody.rap-ext-effect-right-align > :not(#rap-ext-root),\nbody.rap-ext-effect-right-align > :not(#rap-ext-root) * {\n  text-align: right !important;\n}\n\nbody.rap-ext-effect-low-saturation > :not(#rap-ext-root),\nbody.rap-ext-effect-low-saturation > :not(#rap-ext-root) * {\n  filter: saturate(0.5) !important;\n}\n\nbody.rap-ext-effect-high-saturation > :not(#rap-ext-root),\nbody.rap-ext-effect-high-saturation > :not(#rap-ext-root) * {\n  filter: saturate(3) !important;\n}\n\nbody.rap-ext-effect-desaturation > :not(#rap-ext-root),\nbody.rap-ext-effect-desaturation > :not(#rap-ext-root) * {\n  filter: saturate(0) !important;\n}\n\n#rap-ext-root {\n  all: initial;\n}\n\n#rap-ext-root,\n#rap-ext-root * {\n  box-sizing: border-box;\n  font-family:\n    ui-sans-serif,\n    system-ui,\n    -apple-system,\n    BlinkMacSystemFont,\n    \"Segoe UI\",\n    sans-serif;\n}\n\n.rap-ext-launcher {\n  position: fixed;\n  top: 50vh;\n  left: 0;\n  transform: translateY(-50%);\n  z-index: 2147483646;\n  width: 72px;\n  height: 72px;\n  border: 2px solid #122232;\n  border-left: 0;\n  border-radius: 0 18px 18px 0;\n  background: #f7fbff;\n  color: #122232;\n  cursor: pointer;\n  font-size: 32px;\n  line-height: 1;\n}\n\n.rap-ext-panel {\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 2147483645;\n  width: 340px;\n  height: 100vh;\n  padding: 16px;\n  background: #f3f6f8;\n  border-right: 1px solid #c7d3db;\n  box-shadow: 0 0 30px rgba(10, 31, 51, 0.18);\n  color: #10212f;\n  overflow: auto;\n}\n\n.rap-ext-panel__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 12px;\n}\n\n.rap-ext-panel__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n}\n\n.rap-ext-reset {\n  border: 1px solid #9db1bd;\n  background: #fff;\n  color: #10212f;\n  border-radius: 10px;\n  padding: 8px 12px;\n  cursor: pointer;\n}\n\n.rap-ext-reset[disabled] {\n  opacity: 0.45;\n  cursor: default;\n}\n\n.rap-ext-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n\n.rap-ext-feature {\n  border: 1px solid #c4d2da;\n  background: #fff;\n  color: #10212f;\n  border-radius: 16px;\n  min-height: 88px;\n  padding: 12px;\n  text-align: left;\n  cursor: pointer;\n}\n\n.rap-ext-feature[data-active=\"true\"] {\n  background: #1d6f4b;\n  border-color: #1d6f4b;\n  color: #fff;\n}\n\n.rap-ext-feature__label {\n  display: block;\n  font-size: 13px;\n  font-weight: 700;\n  line-height: 1.35;\n}\n\n.rap-ext-feature__state {\n  display: block;\n  margin-top: 8px;\n  font-size: 12px;\n  opacity: 0.75;\n}\n\n.rap-ext-mask {\n  position: fixed;\n  left: 0;\n  right: 0;\n  background: rgba(0, 0, 0, 0.5);\n  pointer-events: none;\n  z-index: 2147483644;\n}\n\n.rap-ext-modal {\n  position: fixed;\n  inset: 0;\n  z-index: 2147483647;\n  background: rgba(16, 33, 47, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n}\n\n.rap-ext-modal__dialog {\n  width: min(760px, 100%);\n  max-height: 80vh;\n  overflow: auto;\n  background: #fff;\n  color: #10212f;\n  border-radius: 16px;\n  box-shadow: 0 20px 60px rgba(16, 33, 47, 0.24);\n}\n\n.rap-ext-modal__header {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 18px 20px 0;\n}\n\n.rap-ext-modal__tabs {\n  display: flex;\n  gap: 8px;\n  padding: 16px 20px 0;\n}\n\n.rap-ext-tab {\n  border: 1px solid #c4d2da;\n  background: #fff;\n  padding: 8px 12px;\n  border-radius: 999px;\n  cursor: pointer;\n}\n\n.rap-ext-tab[data-active=\"true\"] {\n  background: #10212f;\n  color: #fff;\n  border-color: #10212f;\n}\n\n.rap-ext-modal__content {\n  padding: 20px;\n}\n\n.rap-ext-list {\n  display: grid;\n  gap: 10px;\n}\n\n.rap-ext-list a {\n  color: #0a55a1;\n  word-break: break-word;\n}\n\n.rap-ext-heading {\n  display: grid;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n\n.rap-ext-heading__tag {\n  display: inline-flex;\n  width: fit-content;\n  padding: 4px 8px;\n  border-radius: 999px;\n  background: #e7eef3;\n  font-size: 12px;\n  text-transform: uppercase;\n}\n\n.rap-ext-modal__close {\n  border: 0;\n  background: transparent;\n  font-size: 22px;\n  cursor: pointer;\n  color: #10212f;\n}\n";
  styleInject(css_248z);

  const translation = {
      en: {
          accessibilityMenu: "Accessibility Menu",
          reset: "Reset",
          bigCursor: "Big Cursor",
          readingMask: "Reading Mask",
          hideImage: "Hide Image",
          highlightLink: "Highlight Link",
          increaseLetterSpace: "Increase Letter Space",
          increaseLineHeight: "Increase Line Height",
          darkContrast: "Dark Contrast",
          lightContrast: "Light Contrast",
          invertColor: "Invert Color",
          pageStructure: "Page Structure",
          leftAlign: "Left Align",
          rightAlign: "Right Align",
          lowSaturation: "Low Saturation",
          highSaturation: "High Saturation",
          desaturate: "Desaturate",
          links: "Links",
          headings: "Headings",
          language: "Language",
          english: "English",
          german: "German",
          portuguese: "Portuguese",
          currentLanguage: "English",
          magnify: "Magnify text",
      },
      de: {
          accessibilityMenu: "Barrierefreiheit-Menü",
          reset: "Zurücksetzen",
          bigCursor: "Großer Cursor",
          readingMask: "Lesemaske",
          hideImage: "Bild ausblenden",
          highlightLink: "Link hervorheben",
          increaseLetterSpace: "Buchstabenabstand vergrößern",
          increaseLineHeight: "Zeilenhöhe vergrößern",
          darkContrast: "Dunkler Kontrast",
          lightContrast: "Heller Kontrast",
          invertColor: "Farben umkehren",
          pageStructure: "Seitenstruktur",
          leftAlign: "Links ausrichten",
          rightAlign: "Rechts ausrichten",
          lowSaturation: "Geringe Sättigung",
          highSaturation: "Hohe Sättigung",
          desaturate: "Entsättigen",
          links: "Links",
          headings: "Überschriften",
          language: "Sprache",
          english: "Englisch",
          german: "Deutsch",
          portuguese: "Portugiesisch",
          currentLanguage: "Deutsch",
          magnify: "Text vergrößern",
      },
      pt: {
          accessibilityMenu: "Menu de accessibilidade",
          reset: "Redefinir",
          bigCursor: "Cursor grande",
          readingMask: "Máscara de leitura",
          hideImage: "Ocultar imagens",
          highlightLink: "Links destacados",
          increaseLetterSpace: "Espaçamento do texto",
          increaseLineHeight: "Altura da linha",
          darkContrast: "Contraste escuro",
          lightContrast: "Contraste claro",
          invertColor: "Inverter cores",
          pageStructure: "Estrutura da página",
          leftAlign: "Alinhamento à esquerda",
          rightAlign: "Alinhamento à direita",
          lowSaturation: "Baixa saturação",
          highSaturation: "Alta saturação",
          desaturate: "Dessaturar",
          links: "Links",
          headings: "Títulos",
          language: "Língua",
          english: "Inglês",
          german: "Alemão",
          portuguese: "Português",
          currentLanguage: "Português",
          magnify: "Text maior",
      },
  };

  const persistedFeatures = [
      "BIG_CURSOR" /* Types.BIG_CURSOR */,
      "READING_MASK" /* Types.READING_MASK */,
      "HIGHLIGHT_LINK" /* Types.HIGHLIGHT_LINK */,
      "HIDE_IMAGE" /* Types.HIDE_IMAGE */,
      "INCREASE_LETTER_SPACE" /* Types.INCREASE_LETTER_SPACE */,
      "INCREASE_LINE_HEIGHT" /* Types.INCREASE_LINE_HEIGHT */,
      "DARK_CONTRAST" /* Types.DARK_CONTRAST */,
      "LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */,
      "INVERT_COLOR" /* Types.INVERT_COLOR */,
      "LEFT_ALIGN" /* Types.LEFT_ALIGN */,
      "RIGHT_ALIGN" /* Types.RIGHT_ALIGN */,
      "LOW_SATURATION" /* Types.LOW_SATURATION */,
      "HIGH_SATURATION" /* Types.HIGH_SATURATION */,
      "DESATURATE" /* Types.DESATURATE */,
      "MAGNIFY" /* Types.MAGNIFY */,
  ];
  const storageKeys = {
      ["BIG_CURSOR" /* Types.BIG_CURSOR */]: "bigCursor",
      ["READING_MASK" /* Types.READING_MASK */]: "readingMask",
      ["HIGHLIGHT_LINK" /* Types.HIGHLIGHT_LINK */]: "highlightLink",
      ["HIDE_IMAGE" /* Types.HIDE_IMAGE */]: "hideImage",
      ["INCREASE_LETTER_SPACE" /* Types.INCREASE_LETTER_SPACE */]: "increasedLetterSpace",
      ["INCREASE_LINE_HEIGHT" /* Types.INCREASE_LINE_HEIGHT */]: "increasedLineHeight",
      ["DARK_CONTRAST" /* Types.DARK_CONTRAST */]: "darkContrast",
      ["LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */]: "lightContrast",
      ["INVERT_COLOR" /* Types.INVERT_COLOR */]: "invertColor",
      ["PAGE_STRUCTURE" /* Types.PAGE_STRUCTURE */]: "pageStructure",
      ["LEFT_ALIGN" /* Types.LEFT_ALIGN */]: "leftAlign",
      ["RIGHT_ALIGN" /* Types.RIGHT_ALIGN */]: "rightAlign",
      ["LOW_SATURATION" /* Types.LOW_SATURATION */]: "lowSaturation",
      ["HIGH_SATURATION" /* Types.HIGH_SATURATION */]: "highSaturation",
      ["DESATURATE" /* Types.DESATURATE */]: "desaturation",
      ["MAGNIFY" /* Types.MAGNIFY */]: "magnify",
  };
  const scopedClassNames = {
      package: {
          ["BIG_CURSOR" /* Types.BIG_CURSOR */]: "cursor",
          ["HIGHLIGHT_LINK" /* Types.HIGHLIGHT_LINK */]: "highlight-link",
          ["HIDE_IMAGE" /* Types.HIDE_IMAGE */]: "hide-image",
          ["INCREASE_LETTER_SPACE" /* Types.INCREASE_LETTER_SPACE */]: "increased-letter-space",
          ["INCREASE_LINE_HEIGHT" /* Types.INCREASE_LINE_HEIGHT */]: "increased-line-height",
          ["LEFT_ALIGN" /* Types.LEFT_ALIGN */]: "left-align",
          ["RIGHT_ALIGN" /* Types.RIGHT_ALIGN */]: "right-align",
          ["LOW_SATURATION" /* Types.LOW_SATURATION */]: "low-saturation",
          ["HIGH_SATURATION" /* Types.HIGH_SATURATION */]: "high-saturation",
          ["DESATURATE" /* Types.DESATURATE */]: "desaturation",
          ["MAGNIFY" /* Types.MAGNIFY */]: "magnify",
      },
      extension: {
          ["BIG_CURSOR" /* Types.BIG_CURSOR */]: "rap-ext-effect-cursor",
          ["HIGHLIGHT_LINK" /* Types.HIGHLIGHT_LINK */]: "rap-ext-effect-highlight-link",
          ["HIDE_IMAGE" /* Types.HIDE_IMAGE */]: "rap-ext-effect-hide-image",
          ["INCREASE_LETTER_SPACE" /* Types.INCREASE_LETTER_SPACE */]: "rap-ext-effect-increased-letter-space",
          ["INCREASE_LINE_HEIGHT" /* Types.INCREASE_LINE_HEIGHT */]: "rap-ext-effect-increased-line-height",
          ["LEFT_ALIGN" /* Types.LEFT_ALIGN */]: "rap-ext-effect-left-align",
          ["RIGHT_ALIGN" /* Types.RIGHT_ALIGN */]: "rap-ext-effect-right-align",
          ["LOW_SATURATION" /* Types.LOW_SATURATION */]: "rap-ext-effect-low-saturation",
          ["HIGH_SATURATION" /* Types.HIGH_SATURATION */]: "rap-ext-effect-high-saturation",
          ["DESATURATE" /* Types.DESATURATE */]: "rap-ext-effect-desaturation",
          ["MAGNIFY" /* Types.MAGNIFY */]: "rap-ext-effect-magnify",
      },
  };
  const bodyClassNames = {
      package: {
          ["DARK_CONTRAST" /* Types.DARK_CONTRAST */]: "dark-contrast",
          ["LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */]: "light-contrast",
          ["INVERT_COLOR" /* Types.INVERT_COLOR */]: "invert-color",
      },
      extension: {
          ["DARK_CONTRAST" /* Types.DARK_CONTRAST */]: "rap-ext-body-dark-contrast",
          ["LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */]: "rap-ext-body-light-contrast",
          ["INVERT_COLOR" /* Types.INVERT_COLOR */]: "rap-ext-body-invert-color",
      },
  };
  const contrastExclusive = [
      "READING_MASK" /* Types.READING_MASK */,
      "DARK_CONTRAST" /* Types.DARK_CONTRAST */,
      "LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */,
      "INVERT_COLOR" /* Types.INVERT_COLOR */,
      "LOW_SATURATION" /* Types.LOW_SATURATION */,
      "HIGH_SATURATION" /* Types.HIGH_SATURATION */,
      "DESATURATE" /* Types.DESATURATE */,
  ];
  function createDefaultFeatureState() {
      return {
          ["BIG_CURSOR" /* Types.BIG_CURSOR */]: false,
          ["READING_MASK" /* Types.READING_MASK */]: false,
          ["HIGHLIGHT_LINK" /* Types.HIGHLIGHT_LINK */]: false,
          ["HIDE_IMAGE" /* Types.HIDE_IMAGE */]: false,
          ["INCREASE_LETTER_SPACE" /* Types.INCREASE_LETTER_SPACE */]: false,
          ["INCREASE_LINE_HEIGHT" /* Types.INCREASE_LINE_HEIGHT */]: false,
          ["DARK_CONTRAST" /* Types.DARK_CONTRAST */]: false,
          ["LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */]: false,
          ["INVERT_COLOR" /* Types.INVERT_COLOR */]: false,
          ["PAGE_STRUCTURE" /* Types.PAGE_STRUCTURE */]: false,
          ["LEFT_ALIGN" /* Types.LEFT_ALIGN */]: false,
          ["RIGHT_ALIGN" /* Types.RIGHT_ALIGN */]: false,
          ["LOW_SATURATION" /* Types.LOW_SATURATION */]: false,
          ["HIGH_SATURATION" /* Types.HIGH_SATURATION */]: false,
          ["DESATURATE" /* Types.DESATURATE */]: false,
          ["MAGNIFY" /* Types.MAGNIFY */]: false,
      };
  }
  function hasAnyActiveFeature(state) {
      return persistedFeatures.some((feature) => state[feature]);
  }
  function getScopedClassNames(state, variant) {
      return Object.entries(scopedClassNames[variant]).reduce((classNames, [feature, className]) => {
          if (state[feature]) {
              classNames.push(className);
          }
          return classNames;
      }, []);
  }
  class AccessibilityStore {
      constructor(context, persistence) {
          Object.defineProperty(this, "state", {
              enumerable: true,
              configurable: true,
              writable: true,
              value: createDefaultFeatureState()
          });
          Object.defineProperty(this, "listeners", {
              enumerable: true,
              configurable: true,
              writable: true,
              value: new Set()
          });
          Object.defineProperty(this, "scopeElement", {
              enumerable: true,
              configurable: true,
              writable: true,
              value: null
          });
          Object.defineProperty(this, "context", {
              enumerable: true,
              configurable: true,
              writable: true,
              value: void 0
          });
          Object.defineProperty(this, "persistence", {
              enumerable: true,
              configurable: true,
              writable: true,
              value: void 0
          });
          this.context = context;
          this.persistence = persistence;
      }
      async init() {
          const persisted = await this.persistence.load();
          this.state = { ...createDefaultFeatureState(), ...persisted };
          this.applyEffects();
          this.emit();
          return this.getState();
      }
      subscribe(listener) {
          this.listeners.add(listener);
          listener(this.getState());
          return () => {
              this.listeners.delete(listener);
          };
      }
      destroy() {
          this.cleanupEffects();
          this.listeners.clear();
      }
      getState() {
          return { ...this.state };
      }
      isEnabled(feature) {
          return this.state[feature];
      }
      setScopeElement(element) {
          if (this.scopeElement === element) {
              return;
          }
          if (this.scopeElement) {
              this.removeScopedClasses(this.scopeElement);
          }
          this.scopeElement = element;
          this.applyEffects();
      }
      setMaxFontSize(maxFontSize) {
          this.context.maxFontSize = maxFontSize;
          this.applyEffects();
      }
      async toggle(feature) {
          const nextState = !this.state[feature];
          const newState = { ...this.state, [feature]: nextState };
          if (feature === "LEFT_ALIGN" /* Types.LEFT_ALIGN */ && nextState) {
              newState["RIGHT_ALIGN" /* Types.RIGHT_ALIGN */] = false;
          }
          if (feature === "RIGHT_ALIGN" /* Types.RIGHT_ALIGN */ && nextState) {
              newState["LEFT_ALIGN" /* Types.LEFT_ALIGN */] = false;
          }
          if (contrastExclusive.includes(feature) && nextState) {
              for (const exclusiveFeature of contrastExclusive) {
                  newState[exclusiveFeature] = exclusiveFeature === feature;
              }
          }
          this.state = newState;
          this.applyEffects();
          await this.persistence.save(this.state);
          this.emit();
      }
      async reset() {
          this.state = createDefaultFeatureState();
          this.applyEffects();
          await this.persistence.clear();
          this.emit();
      }
      emit() {
          const snapshot = this.getState();
          this.listeners.forEach((listener) => listener(snapshot));
      }
      cleanupEffects() {
          if (this.scopeElement) {
              this.removeScopedClasses(this.scopeElement);
          }
          const body = this.context.document.body;
          Object.values(bodyClassNames[this.context.variant]).forEach((className) => {
              body.classList.remove(className);
          });
          this.context.document.documentElement.style.fontSize = "inherit";
      }
      applyEffects() {
          const { document, variant } = this.context;
          const body = document.body;
          if (this.scopeElement) {
              this.removeScopedClasses(this.scopeElement);
              getScopedClassNames(this.state, variant).forEach((className) => {
                  this.scopeElement?.classList.add(className);
              });
          }
          Object.values(bodyClassNames[variant]).forEach((className) => {
              body.classList.remove(className);
          });
          Object.entries(bodyClassNames[variant]).forEach(([feature, className]) => {
              if (this.state[feature]) {
                  body.classList.add(className);
              }
          });
          document.documentElement.style.fontSize = this.state["MAGNIFY" /* Types.MAGNIFY */]
              ? `${this.context.maxFontSize || 24}px`
              : "inherit";
      }
      removeScopedClasses(element) {
          Object.values(scopedClassNames[this.context.variant]).forEach((className) => {
              element.classList.remove(className);
          });
      }
  }
  function createChromeStorageAdapter(storageArea) {
      return {
          async load() {
              const keys = persistedFeatures.map((feature) => storageKeys[feature]);
              const items = await new Promise((resolve) => {
                  storageArea.get(keys, (result) => resolve(result || {}));
              });
              const nextState = {};
              persistedFeatures.forEach((feature) => {
                  nextState[feature] = !!items[storageKeys[feature]];
              });
              return nextState;
          },
          async save(state) {
              const nextItems = persistedFeatures.reduce((items, feature) => {
                  if (state[feature]) {
                      items[storageKeys[feature]] = "1";
                  }
                  return items;
              }, {});
              const removals = persistedFeatures
                  .filter((feature) => !state[feature])
                  .map((feature) => storageKeys[feature]);
              if (Object.keys(nextItems).length > 0) {
                  await new Promise((resolve) => {
                      storageArea.set(nextItems, () => resolve());
                  });
              }
              if (removals.length > 0) {
                  await new Promise((resolve) => {
                      storageArea.remove(removals, () => resolve());
                  });
              }
          },
          async clear() {
              const keys = persistedFeatures.map((feature) => storageKeys[feature]);
              await new Promise((resolve) => {
                  storageArea.remove(keys, () => resolve());
              });
          },
      };
  }

  function getTextContent(element) {
      let text = "";
      element.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) {
              text += node.textContent || "";
          }
          else if (node.nodeType === Node.ELEMENT_NODE) {
              text += getTextContent(node);
          }
      });
      return text.trim();
  }
  function collectLinks(targetDocument) {
      return Array.from(targetDocument.querySelectorAll("a")).reduce((links, link) => {
          const href = link.getAttribute("href");
          if (!href) {
              return links;
          }
          links.push({ href, text: getTextContent(link) });
          return links;
      }, []);
  }
  function getHeadingData(node) {
      const nodeData = {
          tagName: node.tagName.toLowerCase(),
          innerText: node.innerText || node.textContent?.trim() || "",
          innerTexts: [],
          children: [],
      };
      for (const childNode of Array.from(node.childNodes)) {
          if (childNode.nodeType === Node.ELEMENT_NODE) {
              const element = childNode;
              if (/^H\d$/.test(element.tagName)) {
                  nodeData.children.push(getHeadingData(element));
              }
              else {
                  nodeData.children = nodeData.children.concat(getHeadingData(element).children);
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
  function collectHeadings(targetDocument) {
      return Array.from(targetDocument.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((heading) => getHeadingData(heading));
  }

  const ROOT_ID = "rap-ext-root";
  const featureOrder = [
      "BIG_CURSOR" /* Types.BIG_CURSOR */,
      "HIGHLIGHT_LINK" /* Types.HIGHLIGHT_LINK */,
      "READING_MASK" /* Types.READING_MASK */,
      "HIDE_IMAGE" /* Types.HIDE_IMAGE */,
      "INCREASE_LETTER_SPACE" /* Types.INCREASE_LETTER_SPACE */,
      "INCREASE_LINE_HEIGHT" /* Types.INCREASE_LINE_HEIGHT */,
      "DARK_CONTRAST" /* Types.DARK_CONTRAST */,
      "LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */,
      "INVERT_COLOR" /* Types.INVERT_COLOR */,
      "PAGE_STRUCTURE" /* Types.PAGE_STRUCTURE */,
      "LEFT_ALIGN" /* Types.LEFT_ALIGN */,
      "RIGHT_ALIGN" /* Types.RIGHT_ALIGN */,
      "LOW_SATURATION" /* Types.LOW_SATURATION */,
      "HIGH_SATURATION" /* Types.HIGH_SATURATION */,
      "DESATURATE" /* Types.DESATURATE */,
      "MAGNIFY" /* Types.MAGNIFY */,
  ];
  const featureLabels = {
      ["BIG_CURSOR" /* Types.BIG_CURSOR */]: "bigCursor",
      ["READING_MASK" /* Types.READING_MASK */]: "readingMask",
      ["HIGHLIGHT_LINK" /* Types.HIGHLIGHT_LINK */]: "highlightLink",
      ["HIDE_IMAGE" /* Types.HIDE_IMAGE */]: "hideImage",
      ["INCREASE_LETTER_SPACE" /* Types.INCREASE_LETTER_SPACE */]: "increaseLetterSpace",
      ["INCREASE_LINE_HEIGHT" /* Types.INCREASE_LINE_HEIGHT */]: "increaseLineHeight",
      ["DARK_CONTRAST" /* Types.DARK_CONTRAST */]: "darkContrast",
      ["LIGHT_CONTRAST" /* Types.LIGHT_CONTRAST */]: "lightContrast",
      ["INVERT_COLOR" /* Types.INVERT_COLOR */]: "invertColor",
      ["PAGE_STRUCTURE" /* Types.PAGE_STRUCTURE */]: "pageStructure",
      ["LEFT_ALIGN" /* Types.LEFT_ALIGN */]: "leftAlign",
      ["RIGHT_ALIGN" /* Types.RIGHT_ALIGN */]: "rightAlign",
      ["LOW_SATURATION" /* Types.LOW_SATURATION */]: "lowSaturation",
      ["HIGH_SATURATION" /* Types.HIGH_SATURATION */]: "highSaturation",
      ["DESATURATE" /* Types.DESATURATE */]: "desaturate",
      ["MAGNIFY" /* Types.MAGNIFY */]: "magnify",
  };
  function escapeHtml(value) {
      return value
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
  }
  function renderHeadingTree(headings) {
      return headings
          .map((heading) => {
          return `<div class="rap-ext-heading">
        <span class="rap-ext-heading__tag">${escapeHtml(heading.tagName)}</span>
        <span>${escapeHtml(heading.innerText || heading.innerTexts.join(" "))}</span>
        ${renderHeadingTree(heading.children)}
      </div>`;
      })
          .join("");
  }
  async function mountExtension() {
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
      const store = new AccessibilityStore({
          document,
          variant: "extension",
          maxFontSize: 24,
      }, createChromeStorageAdapter(chrome.storage.local));
      store.setScopeElement(document.body);
      let featureState = await store.init();
      let panelOpen = true;
      let pageStructureOpen = false;
      let pageTab = "links";
      let mouseYPosition = Math.round(window.innerHeight / 2);
      let links = [];
      let headings = [];
      const handleMouseMove = (event) => {
          mouseYPosition = event.clientY;
          if (featureState["READING_MASK" /* Types.READING_MASK */]) {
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
          const readingMaskActive = featureState["READING_MASK" /* Types.READING_MASK */];
          const pageStructureHtml = pageStructureOpen
              ? `<div class="rap-ext-modal" data-role="modal-backdrop">
          <div class="rap-ext-modal__dialog" role="dialog" aria-modal="true" aria-label="${escapeHtml(language.pageStructure)}">
            <div class="rap-ext-modal__header">
              <h2 class="rap-ext-panel__title">${escapeHtml(language.pageStructure)}</h2>
              <button type="button" class="rap-ext-modal__close" data-action="close-page-structure" aria-label="Close">×</button>
            </div>
            <div class="rap-ext-modal__tabs">
              <button type="button" class="rap-ext-tab" data-action="tab-links" data-active="${pageTab === "links"}">${escapeHtml(language.links)}</button>
              <button type="button" class="rap-ext-tab" data-action="tab-headings" data-active="${pageTab === "headings"}">${escapeHtml(language.headings)}</button>
            </div>
            <div class="rap-ext-modal__content">
              ${pageTab === "links"
                ? `<div class="rap-ext-list">${links
                    .map((link) => {
                    const label = link.text || link.href;
                    return `<a href="${escapeHtml(link.href)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
                })
                    .join("")}</div>`
                : `<div class="rap-ext-list">${renderHeadingTree(headings)}</div>`}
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
      <button type="button" class="rap-ext-launcher" style="left:${launcherOffset}" data-action="toggle-panel" aria-label="${escapeHtml(language.accessibilityMenu)}">♿</button>
      ${panelOpen
            ? `<aside class="rap-ext-panel" aria-label="${escapeHtml(language.accessibilityMenu)}">
            <div class="rap-ext-panel__header">
              <h1 class="rap-ext-panel__title">${escapeHtml(language.accessibilityMenu)}</h1>
              <button type="button" class="rap-ext-reset" data-action="reset" ${!hasAnyActiveFeature(featureState) ? "disabled" : ""}>${escapeHtml(language.reset)}</button>
            </div>
            <div class="rap-ext-grid">${featureButtons}</div>
          </aside>`
            : ""}
      ${readingMaskActive
            ? `<div class="rap-ext-mask" style="top:0;height:${Math.max(mouseYPosition - 50, 0)}px"></div>
             <div class="rap-ext-mask" style="top:${Math.max(mouseYPosition + 50, 0)}px;bottom:0"></div>`
            : ""}
      ${pageStructureHtml}
    `;
          root.querySelectorAll("[data-feature]").forEach((button) => {
              button.addEventListener("click", () => {
                  const feature = button.dataset.feature;
                  if (feature === "PAGE_STRUCTURE" /* Types.PAGE_STRUCTURE */) {
                      openPageStructure();
                      return;
                  }
                  void store.toggle(feature);
              });
          });
          root
              .querySelector("[data-action='toggle-panel']")
              ?.addEventListener("click", () => {
              panelOpen = !panelOpen;
              render();
          });
          root
              .querySelector("[data-action='reset']")
              ?.addEventListener("click", () => {
              pageStructureOpen = false;
              void store.reset();
          });
          root
              .querySelector("[data-action='close-page-structure']")
              ?.addEventListener("click", () => {
              pageStructureOpen = false;
              render();
          });
          root
              .querySelector("[data-action='tab-links']")
              ?.addEventListener("click", () => {
              pageTab = "links";
              render();
          });
          root
              .querySelector("[data-action='tab-headings']")
              ?.addEventListener("click", () => {
              pageTab = "headings";
              render();
          });
          root
              .querySelector("[data-role='modal-backdrop']")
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

})();
//# sourceMappingURL=content-script.js.map
