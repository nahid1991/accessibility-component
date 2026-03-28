import { Types } from "../components/Accessibility/types";

export type FeatureState = Record<Types, boolean>;

export interface PersistenceAdapter {
  load(): Promise<Partial<FeatureState>>;
  save(state: FeatureState): Promise<void>;
  clear(): Promise<void>;
}

export interface PageEffectContext {
  document: Document;
  variant: "package" | "extension";
  maxFontSize: number;
}

const persistedFeatures: Types[] = [
  Types.BIG_CURSOR,
  Types.READING_MASK,
  Types.HIGHLIGHT_LINK,
  Types.HIDE_IMAGE,
  Types.INCREASE_LETTER_SPACE,
  Types.INCREASE_LINE_HEIGHT,
  Types.DARK_CONTRAST,
  Types.LIGHT_CONTRAST,
  Types.INVERT_COLOR,
  Types.LEFT_ALIGN,
  Types.RIGHT_ALIGN,
  Types.LOW_SATURATION,
  Types.HIGH_SATURATION,
  Types.DESATURATE,
  Types.MAGNIFY,
];

const storageKeys: Record<Types, string> = {
  [Types.BIG_CURSOR]: "bigCursor",
  [Types.READING_MASK]: "readingMask",
  [Types.HIGHLIGHT_LINK]: "highlightLink",
  [Types.HIDE_IMAGE]: "hideImage",
  [Types.INCREASE_LETTER_SPACE]: "increasedLetterSpace",
  [Types.INCREASE_LINE_HEIGHT]: "increasedLineHeight",
  [Types.DARK_CONTRAST]: "darkContrast",
  [Types.LIGHT_CONTRAST]: "lightContrast",
  [Types.INVERT_COLOR]: "invertColor",
  [Types.PAGE_STRUCTURE]: "pageStructure",
  [Types.LEFT_ALIGN]: "leftAlign",
  [Types.RIGHT_ALIGN]: "rightAlign",
  [Types.LOW_SATURATION]: "lowSaturation",
  [Types.HIGH_SATURATION]: "highSaturation",
  [Types.DESATURATE]: "desaturation",
  [Types.MAGNIFY]: "magnify",
};

const scopedClassNames = {
  package: {
    [Types.BIG_CURSOR]: "cursor",
    [Types.HIGHLIGHT_LINK]: "highlight-link",
    [Types.HIDE_IMAGE]: "hide-image",
    [Types.INCREASE_LETTER_SPACE]: "increased-letter-space",
    [Types.INCREASE_LINE_HEIGHT]: "increased-line-height",
    [Types.LEFT_ALIGN]: "left-align",
    [Types.RIGHT_ALIGN]: "right-align",
    [Types.LOW_SATURATION]: "low-saturation",
    [Types.HIGH_SATURATION]: "high-saturation",
    [Types.DESATURATE]: "desaturation",
    [Types.MAGNIFY]: "magnify",
  },
  extension: {
    [Types.BIG_CURSOR]: "rap-ext-effect-cursor",
    [Types.HIGHLIGHT_LINK]: "rap-ext-effect-highlight-link",
    [Types.HIDE_IMAGE]: "rap-ext-effect-hide-image",
    [Types.INCREASE_LETTER_SPACE]: "rap-ext-effect-increased-letter-space",
    [Types.INCREASE_LINE_HEIGHT]: "rap-ext-effect-increased-line-height",
    [Types.LEFT_ALIGN]: "rap-ext-effect-left-align",
    [Types.RIGHT_ALIGN]: "rap-ext-effect-right-align",
    [Types.LOW_SATURATION]: "rap-ext-effect-low-saturation",
    [Types.HIGH_SATURATION]: "rap-ext-effect-high-saturation",
    [Types.DESATURATE]: "rap-ext-effect-desaturation",
    [Types.MAGNIFY]: "rap-ext-effect-magnify",
  },
} as const;

const bodyClassNames = {
  package: {
    [Types.DARK_CONTRAST]: "dark-contrast",
    [Types.LIGHT_CONTRAST]: "light-contrast",
    [Types.INVERT_COLOR]: "invert-color",
  },
  extension: {
    [Types.DARK_CONTRAST]: "rap-ext-body-dark-contrast",
    [Types.LIGHT_CONTRAST]: "rap-ext-body-light-contrast",
    [Types.INVERT_COLOR]: "rap-ext-body-invert-color",
  },
} as const;

const contrastExclusive = [
  Types.READING_MASK,
  Types.DARK_CONTRAST,
  Types.LIGHT_CONTRAST,
  Types.INVERT_COLOR,
  Types.LOW_SATURATION,
  Types.HIGH_SATURATION,
  Types.DESATURATE,
];

function createDefaultFeatureState(): FeatureState {
  return {
    [Types.BIG_CURSOR]: false,
    [Types.READING_MASK]: false,
    [Types.HIGHLIGHT_LINK]: false,
    [Types.HIDE_IMAGE]: false,
    [Types.INCREASE_LETTER_SPACE]: false,
    [Types.INCREASE_LINE_HEIGHT]: false,
    [Types.DARK_CONTRAST]: false,
    [Types.LIGHT_CONTRAST]: false,
    [Types.INVERT_COLOR]: false,
    [Types.PAGE_STRUCTURE]: false,
    [Types.LEFT_ALIGN]: false,
    [Types.RIGHT_ALIGN]: false,
    [Types.LOW_SATURATION]: false,
    [Types.HIGH_SATURATION]: false,
    [Types.DESATURATE]: false,
    [Types.MAGNIFY]: false,
  };
}

export function hasAnyActiveFeature(state: FeatureState): boolean {
  return persistedFeatures.some((feature) => state[feature]);
}

export function getScopedClassNames(
  state: FeatureState,
  variant: "package" | "extension",
): string[] {
  return Object.entries(scopedClassNames[variant]).reduce<string[]>(
    (classNames, [feature, className]) => {
      if (state[feature as Types]) {
        classNames.push(className);
      }
      return classNames;
    },
    [],
  );
}

type Listener = (state: FeatureState) => void;

export class AccessibilityStore {
  private state: FeatureState = createDefaultFeatureState();
  private listeners = new Set<Listener>();
  private scopeElement: HTMLElement | null = null;
  private readonly context: PageEffectContext;
  private readonly persistence: PersistenceAdapter;

  constructor(context: PageEffectContext, persistence: PersistenceAdapter) {
    this.context = context;
    this.persistence = persistence;
  }

  async init(): Promise<FeatureState> {
    const persisted = await this.persistence.load();
    this.state = { ...createDefaultFeatureState(), ...persisted };
    this.applyEffects();
    this.emit();
    return this.getState();
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  destroy(): void {
    this.cleanupEffects();
    this.listeners.clear();
  }

  getState(): FeatureState {
    return { ...this.state };
  }

  isEnabled(feature: Types): boolean {
    return this.state[feature];
  }

  setScopeElement(element: HTMLElement | null): void {
    if (this.scopeElement === element) {
      return;
    }

    if (this.scopeElement) {
      this.removeScopedClasses(this.scopeElement);
    }

    this.scopeElement = element;
    this.applyEffects();
  }

  setMaxFontSize(maxFontSize: number): void {
    this.context.maxFontSize = maxFontSize;
    this.applyEffects();
  }

  async toggle(feature: Types): Promise<void> {
    const nextState = !this.state[feature];
    const newState = { ...this.state, [feature]: nextState };

    if (feature === Types.LEFT_ALIGN && nextState) {
      newState[Types.RIGHT_ALIGN] = false;
    }

    if (feature === Types.RIGHT_ALIGN && nextState) {
      newState[Types.LEFT_ALIGN] = false;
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

  async reset(): Promise<void> {
    this.state = createDefaultFeatureState();
    this.applyEffects();
    await this.persistence.clear();
    this.emit();
  }

  private emit(): void {
    const snapshot = this.getState();
    this.listeners.forEach((listener) => listener(snapshot));
  }

  private cleanupEffects(): void {
    if (this.scopeElement) {
      this.removeScopedClasses(this.scopeElement);
    }

    const body = this.context.document.body;
    Object.values(bodyClassNames[this.context.variant]).forEach((className) => {
      body.classList.remove(className);
    });
    this.context.document.documentElement.style.fontSize = "inherit";
  }

  private applyEffects(): void {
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
      if (this.state[feature as Types]) {
        body.classList.add(className);
      }
    });

    document.documentElement.style.fontSize = this.state[Types.MAGNIFY]
      ? `${this.context.maxFontSize || 24}px`
      : "inherit";
  }

  private removeScopedClasses(element: HTMLElement): void {
    Object.values(scopedClassNames[this.context.variant]).forEach(
      (className) => {
        element.classList.remove(className);
      },
    );
  }
}

type LocalStorageLike = Pick<
  Storage,
  "getItem" | "setItem" | "removeItem"
>;

export function createLocalStorageAdapter(
  storage: LocalStorageLike,
): PersistenceAdapter {
  return {
    async load() {
      const nextState: Partial<FeatureState> = {};
      persistedFeatures.forEach((feature) => {
        nextState[feature] = !!storage.getItem(storageKeys[feature]);
      });
      return nextState;
    },
    async save(state) {
      persistedFeatures.forEach((feature) => {
        if (state[feature]) {
          storage.setItem(storageKeys[feature], "1");
        } else {
          storage.removeItem(storageKeys[feature]);
        }
      });
    },
    async clear() {
      persistedFeatures.forEach((feature) => {
        storage.removeItem(storageKeys[feature]);
      });
    },
  };
}

type ChromeStorageArea = {
  get(
    keys: string[],
    callback: (items: Record<string, unknown>) => void,
  ): void;
  set(items: Record<string, unknown>, callback?: () => void): void;
  remove(keys: string[], callback?: () => void): void;
};

export function createChromeStorageAdapter(
  storageArea: ChromeStorageArea,
): PersistenceAdapter {
  return {
    async load() {
      const keys = persistedFeatures.map((feature) => storageKeys[feature]);
      const items = await new Promise<Record<string, unknown>>((resolve) => {
        storageArea.get(keys, (result) => resolve(result || {}));
      });

      const nextState: Partial<FeatureState> = {};
      persistedFeatures.forEach((feature) => {
        nextState[feature] = !!items[storageKeys[feature]];
      });
      return nextState;
    },
    async save(state) {
      const nextItems = persistedFeatures.reduce<Record<string, unknown>>(
        (items, feature) => {
          if (state[feature]) {
            items[storageKeys[feature]] = "1";
          }
          return items;
        },
        {},
      );

      const removals = persistedFeatures
        .filter((feature) => !state[feature])
        .map((feature) => storageKeys[feature]);

      if (Object.keys(nextItems).length > 0) {
        await new Promise<void>((resolve) => {
          storageArea.set(nextItems, () => resolve());
        });
      }

      if (removals.length > 0) {
        await new Promise<void>((resolve) => {
          storageArea.remove(removals, () => resolve());
        });
      }
    },
    async clear() {
      const keys = persistedFeatures.map((feature) => storageKeys[feature]);
      await new Promise<void>((resolve) => {
        storageArea.remove(keys, () => resolve());
      });
    },
  };
}
