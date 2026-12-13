import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Payment from "./Payment";
import { paymentCopy } from "../content/copy";

// Payment shows each loader for this long (LOADER_MS in Payment.jsx).
const LOADER_MS = 3000;

const waitForLoader = () =>
  act(() => {
    vi.advanceTimersByTime(LOADER_MS);
  });

describe("Payment", () => {
  // Only setTimeout is faked, so the 3s loaders can be skipped. shouldAdvanceTime
  // keeps it ticking in real time too: Testing Library waits on a 0ms timeout
  // after every interaction, which would otherwise never fire.
  beforeEach(() => {
    vi.useFakeTimers({
      toFake: ["setTimeout", "clearTimeout"],
      shouldAdvanceTime: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("goes from loader, to form, to processing, to the confirmation", async () => {
    const user = userEvent.setup({ delay: null });
    render(
      <Payment planId="pro" onSelectPlan={vi.fn()} onSection={vi.fn()} />,
      {
        wrapper: MemoryRouter,
      },
    );

    expect(
      screen.getByText(paymentCopy.addingMembership("Pro")),
    ).toBeInTheDocument();

    await waitForLoader();
    await user.type(
      screen.getByLabelText(paymentCopy.fields.name.label),
      "Ada Lovelace",
    );
    await user.type(
      screen.getByLabelText(paymentCopy.fields.email.label),
      "ada@example.com",
    );
    await user.click(
      screen.getByRole("button", { name: paymentCopy.checkout }),
    );

    expect(screen.getByText(paymentCopy.processing)).toBeInTheDocument();

    await waitForLoader();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      `${paymentCopy.thanks} ada !`,
    );
    expect(screen.getByText("Pro")).toBeInTheDocument();
    expect(screen.getByText("ada@example.com")).toBeInTheDocument();
  });

  it("starts each step at the top of the page", async () => {
    const scrollTo = vi.spyOn(window, "scrollTo");
    render(
      <Payment planId="pro" onSelectPlan={vi.fn()} onSection={vi.fn()} />,
      { wrapper: MemoryRouter },
    );
    scrollTo.mockClear();

    await waitForLoader();
    expect(
      screen.getByRole("button", { name: paymentCopy.checkout }),
    ).toBeInTheDocument();
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    scrollTo.mockRestore();
  });

  it("tells the app it's on the checkout section", () => {
    const onSection = vi.fn();
    render(
      <Payment planId="basic" onSelectPlan={vi.fn()} onSection={onSection} />,
    );

    expect(onSection).toHaveBeenCalledWith("checkout");
  });
});
