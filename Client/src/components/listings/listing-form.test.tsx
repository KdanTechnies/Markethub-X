import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ListingForm } from "./listing-form";

const createObjectUrl = vi.fn(() => "blob:listing-preview");
const revokeObjectUrl = vi.fn();

beforeEach(() => {
  Object.defineProperty(URL, "createObjectURL", { configurable: true, value: createObjectUrl });
  Object.defineProperty(URL, "revokeObjectURL", { configurable: true, value: revokeObjectUrl });
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("ListingForm image selection", () => {
  it("previews a selected image and lets the user remove it before submission", async () => {
    const user = userEvent.setup();
    render(<ListingForm />);
    const file = new File(["image bytes"], "desk.png", { type: "image/png" });

    fireEvent.change(screen.getByLabelText("Photos"), { target: { files: [file] } });
    expect(await screen.findByAltText("Preview of desk.png")).toBeInTheDocument();
    expect(createObjectUrl).toHaveBeenCalledWith(file);

    await user.click(screen.getByRole("button", { name: "Remove desk.png" }));
    await waitFor(() => expect(screen.queryByAltText("Preview of desk.png")).not.toBeInTheDocument());
    expect(revokeObjectUrl).toHaveBeenCalled();
  });
});
