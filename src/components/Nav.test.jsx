import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import Nav from "./Nav";
import { navCopy } from "../content/copy";
import { SECTION } from "../utils/sections";

const renderNav = (section = SECTION.hero) => {
  const view = render(<Nav section={section} />, { wrapper: MemoryRouter });
  const rerenderWithSection = (nextSection) =>
    view.rerender(<Nav section={nextSection} />);
  return { rerenderWithSection };
};

const menuButton = () =>
  screen.getByRole("button", { name: /open menu|close menu/i });
const menu = () =>
  screen.queryByRole("navigation", { name: navCopy.menuLabel });

describe("Nav", () => {
  it("opens and closes the menu from the hamburger", async () => {
    renderNav();
    expect(menu()).not.toBeInTheDocument();
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(menuButton());
    expect(menu()).toBeInTheDocument();
    expect(menuButton()).toHaveAccessibleName(navCopy.closeMenu);
    expect(menuButton()).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(menuButton());
    expect(menu()).not.toBeInTheDocument();
  });

  it("closes the menu on Escape", async () => {
    renderNav();
    await userEvent.click(menuButton());

    await userEvent.keyboard("{Escape}");
    expect(menu()).not.toBeInTheDocument();
  });

  it("closes the menu when a link is chosen", async () => {
    renderNav();
    await userEvent.click(menuButton());

    await userEvent.click(screen.getByRole("link", { name: navCopy.packages }));
    expect(menu()).not.toBeInTheDocument();
  });

  it("closes the menu when the page scrolls to another section", async () => {
    const { rerenderWithSection } = renderNav(SECTION.hero);
    await userEvent.click(menuButton());

    rerenderWithSection(SECTION.sound);
    expect(menu()).not.toBeInTheDocument();
  });

  it("leaves out PERKS on checkout, which has no perks section", async () => {
    renderNav(SECTION.checkout);
    await userEvent.click(menuButton());

    expect(
      screen.queryByRole("button", { name: navCopy.perks }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: navCopy.home }),
    ).toBeInTheDocument();
  });
});
