import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it, vi } from "vitest";
import Button from "./Button";

const PRICE_PATH = "/price";
const PRICE_PAGE = "price page";

const renderButton = (props) =>
  render(<Button label="Go" {...props} />, { wrapper: MemoryRouter });

// the button on the home route, with a price route to navigate to
const renderOnHomeRoute = (props) =>
  render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Button label="Go" {...props} />} />
        <Route path={PRICE_PATH} element={<p>{PRICE_PAGE}</p>} />
      </Routes>
    </MemoryRouter>,
  );

describe("Button", () => {
  it("renders a router link for `to`", () => {
    renderButton({ to: PRICE_PATH });

    expect(screen.getByRole("link", { name: "Go" })).toHaveAttribute(
      "href",
      PRICE_PATH,
    );
  });

  it("navigates in the app when the router link is clicked", async () => {
    const onClick = vi.fn();
    renderOnHomeRoute({ to: PRICE_PATH, onClick });

    await userEvent.click(screen.getByRole("link", { name: "Go" }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByText(PRICE_PAGE)).toBeInTheDocument();
  });

  it("lets onClick cancel the router link's navigation", async () => {
    renderOnHomeRoute({
      to: PRICE_PATH,
      onClick: (event) => event.preventDefault(),
    });

    await userEvent.click(screen.getByRole("link", { name: "Go" }));
    expect(screen.queryByText(PRICE_PAGE)).not.toBeInTheDocument();
  });

  it("opens `href` in a new tab without exposing this page to it", () => {
    renderButton({ href: "https://example.com" });

    const link = screen.getByRole("link", { name: "Go" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders a plain button that calls onClick", async () => {
    const onClick = vi.fn();
    renderButton({ onClick });

    const button = screen.getByRole("button", { name: "Go" });
    expect(button).toHaveAttribute("type", "button");

    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("keeps its own classes alongside the base one", () => {
    renderButton({ onClick: vi.fn(), className: "button-dark" });

    expect(screen.getByRole("button", { name: "Go" })).toHaveClass(
      "button",
      "button-dark",
    );
  });
});
