import { beforeEach, describe, expect, it, vi } from "vitest";

import { Types } from "../components/Accessibility/types";
import { AccessibilityStore, FeatureState } from "./store";

function createPersistenceStub(initialState: Partial<FeatureState> = {}) {
  return {
    load: vi.fn(async () => initialState),
    save: vi.fn(async () => undefined),
    clear: vi.fn(async () => undefined),
  };
}

describe("AccessibilityStore", () => {
  beforeEach(() => {
    document.body.className = "";
    document.body.innerHTML = '<main id="app"></main>';
    document.documentElement.style.fontSize = "inherit";
  });

  it("rehydrates persisted state and applies matching classes", async () => {
    const persistence = createPersistenceStub({
      [Types.BIG_CURSOR]: true,
      [Types.DARK_CONTRAST]: true,
      [Types.MAGNIFY]: true,
    });
    const store = new AccessibilityStore(
      {
        document,
        variant: "package",
        maxFontSize: 30,
      },
      persistence,
    );
    store.setScopeElement(document.body);

    await store.init();

    expect(document.body.classList.contains("cursor")).toBe(true);
    expect(document.body.classList.contains("dark-contrast")).toBe(true);
    expect(document.documentElement.style.fontSize).toBe("30px");
    expect(store.getState()[Types.BIG_CURSOR]).toBe(true);
  });

  it("enforces exclusive contrast modes when toggled", async () => {
    const persistence = createPersistenceStub({
      [Types.READING_MASK]: true,
      [Types.LOW_SATURATION]: true,
    });
    const store = new AccessibilityStore(
      {
        document,
        variant: "extension",
        maxFontSize: 24,
      },
      persistence,
    );
    store.setScopeElement(document.body);
    await store.init();

    await store.toggle(Types.DARK_CONTRAST);

    const state = store.getState();
    expect(state[Types.DARK_CONTRAST]).toBe(true);
    expect(state[Types.READING_MASK]).toBe(false);
    expect(state[Types.LOW_SATURATION]).toBe(false);
    expect(document.body.classList.contains("rap-ext-body-dark-contrast")).toBe(
      true,
    );
    expect(persistence.save).toHaveBeenCalled();
  });

  it("keeps left and right alignment mutually exclusive", async () => {
    const persistence = createPersistenceStub();
    const store = new AccessibilityStore(
      {
        document,
        variant: "package",
        maxFontSize: 24,
      },
      persistence,
    );
    store.setScopeElement(document.body);
    await store.init();

    await store.toggle(Types.LEFT_ALIGN);
    await store.toggle(Types.RIGHT_ALIGN);

    const state = store.getState();
    expect(state[Types.LEFT_ALIGN]).toBe(false);
    expect(state[Types.RIGHT_ALIGN]).toBe(true);
    expect(document.body.classList.contains("left-align")).toBe(false);
    expect(document.body.classList.contains("right-align")).toBe(true);
  });

  it("reset clears effects and persistence", async () => {
    const persistence = createPersistenceStub({
      [Types.BIG_CURSOR]: true,
      [Types.INVERT_COLOR]: true,
      [Types.MAGNIFY]: true,
    });
    const store = new AccessibilityStore(
      {
        document,
        variant: "package",
        maxFontSize: 26,
      },
      persistence,
    );
    store.setScopeElement(document.body);
    await store.init();

    await store.reset();

    expect(document.body.className).toBe("");
    expect(document.documentElement.style.fontSize).toBe("inherit");
    expect(persistence.clear).toHaveBeenCalledTimes(1);
    expect(store.getState()[Types.BIG_CURSOR]).toBe(false);
    expect(store.getState()[Types.INVERT_COLOR]).toBe(false);
  });
});
