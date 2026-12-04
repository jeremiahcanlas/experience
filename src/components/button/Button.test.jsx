import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import Button from "./Button";

const renderButton = (props) =>
  render(<Button label="Go" {...props} />, { wrapper: MemoryRouter });

describe("Button", () => {
  it("renders a router link for `to`", () => {
    renderButton({ to: "/price" });

    expect(screen.getByRole("link", { name: "Go" })).toHaveAttribute(
      "href",
      "/price",
    );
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
