// Runs before every test file (see test.setupFiles in vite.config.js).
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { MotionGlobalConfig } from "motion/react";
import { afterEach, vi } from "vitest";

// Animations finish instantly, so tests don't wait on them.
MotionGlobalConfig.skipAnimations = true;

afterEach(() => {
  cleanup();
});

// jsdom doesn't implement these browser APIs; stub the ones the app calls.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", IntersectionObserverStub);

vi.stubGlobal("matchMedia", (query) => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
}));

window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};
