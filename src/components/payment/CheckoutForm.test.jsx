import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CheckoutForm from "./CheckoutForm";
import { paymentCopy } from "../../content/copy";

const { fields } = paymentCopy;

const renderForm = (props = {}) => {
  const handlers = { onSelectPlan: vi.fn(), onSubmit: vi.fn() };
  render(<CheckoutForm planId="advanced" {...handlers} {...props} />);
  return handlers;
};

const nameInput = () => screen.getByLabelText(fields.name.label);
const emailInput = () => screen.getByLabelText(fields.email.label);
const submit = () =>
  userEvent.click(screen.getByRole("button", { name: paymentCopy.checkout }));

describe("CheckoutForm", () => {
  it("shows both errors and doesn't submit when empty", async () => {
    const { onSubmit } = renderForm();

    await submit();

    expect(screen.getByText(fields.name.error)).toBeInTheDocument();
    expect(screen.getByText(fields.email.error)).toBeInTheDocument();
    expect(nameInput()).toHaveAttribute("aria-invalid", "true");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits the name and email once both are valid", async () => {
    const { onSubmit } = renderForm();

    await userEvent.type(nameInput(), "Ada Lovelace");
    await userEvent.type(emailInput(), "ada@example.com");
    await submit();

    expect(onSubmit).toHaveBeenCalledWith({
      name: "Ada Lovelace",
      email: "ada@example.com",
    });
  });

  it("clears a field's error as soon as it becomes valid", async () => {
    renderForm();

    await userEvent.type(emailInput(), "ada@");
    expect(screen.getByText(fields.email.error)).toBeInTheDocument();

    await userEvent.type(emailInput(), "example.com");
    expect(screen.queryByText(fields.email.error)).not.toBeInTheDocument();
  });

  it("checks the selected plan and reports a new choice by id", async () => {
    const { onSelectPlan } = renderForm({ planId: "pro" });

    expect(screen.getByRole("radio", { name: /pro/i })).toBeChecked();

    await userEvent.click(screen.getByRole("radio", { name: /basic/i }));
    expect(onSelectPlan).toHaveBeenCalledWith("basic");
  });
});
