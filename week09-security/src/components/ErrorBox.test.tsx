import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ErrorBox } from "./StateBox";

afterEach(cleanup);

describe("ErrorBox", () => {
  it("shows the message", () => {
    render(<ErrorBox message="Could not load projects." onRetry={() => {}} />);
    expect(screen.getByRole("alert").textContent).toContain("Could not load projects.");
  });

  it("calls onRetry once when Try again is clicked", async () => {
    const onRetry = vi.fn();
    render(<ErrorBox message="Could not load projects." onRetry={onRetry} />);
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
