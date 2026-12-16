import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import RizzWelcome, {
  DEFAULT_RIZZ_OPTIONS,
  type RizzOption,
} from "./RizzWelcome";

describe("RizzWelcome", () => {
  it("renders the greeting, subtitle and the four default options", () => {
    render(<RizzWelcome />);

    expect(
      screen.getByRole("heading", { level: 1, name: /hi, i.m rizz/i }),
    ).toBeTruthy();
    expect(screen.getByText("How can I help you today?")).toBeTruthy();
    expect(screen.getAllByRole("button")).toHaveLength(4);
    expect(screen.getByRole("region", { name: "Rizz welcome" })).toBeTruthy();
  });

  it("calls onSelect with the option id", () => {
    const onSelect = vi.fn();
    render(<RizzWelcome onSelect={onSelect} />);

    fireEvent.click(screen.getByRole("button", { name: /value my trade-in/i }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith("trade-in");
  });

  it("does not crash when onSelect is not given", () => {
    render(<RizzWelcome />);
    expect(() =>
      fireEvent.click(screen.getByRole("button", { name: /financing/i })),
    ).not.toThrow();
  });

  it("falls back to the default name when agentName is blank", () => {
    render(<RizzWelcome agentName="   " />);
    expect(screen.getByRole("heading", { name: /hi, i.m rizz/i })).toBeTruthy();
  });

  it("uses a custom agent name", () => {
    render(<RizzWelcome agentName="Tia" />);
    expect(screen.getByRole("heading", { name: /hi, i.m tia/i })).toBeTruthy();
  });

  it("disables every option and ignores clicks while disabled", () => {
    const onSelect = vi.fn();
    render(<RizzWelcome onSelect={onSelect} disabled />);

    for (const button of screen.getAllByRole("button")) {
      expect((button as HTMLButtonElement).disabled).toBe(true);
      fireEvent.click(button);
    }
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("disables a single option", () => {
    const onSelect = vi.fn();
    const options: RizzOption[] = [
      { id: "car-discovery", title: "Find a car" },
      { id: "manage-appointments", title: "Appointments", disabled: true },
    ];
    render(<RizzWelcome options={options} onSelect={onSelect} />);

    fireEvent.click(screen.getByRole("button", { name: /appointments/i }));
    fireEvent.click(screen.getByRole("button", { name: /find a car/i }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith("car-discovery");
  });

  it("accepts custom option ids", () => {
    const onSelect = vi.fn<(id: "test-drive") => void>();
    render(
      <RizzWelcome
        options={[{ id: "test-drive", title: "Book a test drive" }]}
        onSelect={onSelect}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /test drive/i }));
    expect(onSelect).toHaveBeenCalledWith("test-drive");
  });

  it("renders no list when options is empty", () => {
    const { container } = render(<RizzWelcome options={[]} />);
    expect(container.querySelector("ul")).toBeNull();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("renders duplicate option ids without key warnings", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    render(
      <RizzWelcome
        options={[
          { id: "financing", title: "Loans" },
          { id: "financing", title: "Offers" },
        ]}
      />,
    );

    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });

  it("omits the subtitle and hint when they are empty", () => {
    render(
      <RizzWelcome
        subtitle=""
        options={[{ id: "financing", title: "Financing" }]}
      />,
    );
    expect(screen.queryByText("How can I help you today?")).toBeNull();
    expect(screen.getByRole("button").textContent).toBe("Financing");
  });

  it("honours and clamps headingLevel", () => {
    const { rerender } = render(<RizzWelcome headingLevel={3} />);
    expect(screen.getByRole("heading", { level: 3 })).toBeTruthy();

    rerender(<RizzWelcome headingLevel={9 as never} />);
    expect(screen.getByRole("heading", { level: 6 })).toBeTruthy();
  });

  it("keeps the default options frozen", () => {
    expect(Object.isFrozen(DEFAULT_RIZZ_OPTIONS)).toBe(true);
    expect(Object.isFrozen(DEFAULT_RIZZ_OPTIONS[0])).toBe(true);
    expect(DEFAULT_RIZZ_OPTIONS.map((o) => o.id)).toEqual([
      "car-discovery",
      "manage-appointments",
      "trade-in",
      "financing",
    ]);
  });
});
