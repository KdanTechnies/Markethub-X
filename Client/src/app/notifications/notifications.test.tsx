import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import NotificationsPage from "./page";

describe("notifications page", () => {
  it("provides a pending notification interface without fake records", () => {
    render(<NotificationsPage />);
    expect(screen.getByRole("heading", { name: "Notifications" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Mark all as read" })).toBeDisabled();
    expect(screen.queryByText(/new fake|sample notification/i)).not.toBeInTheDocument();
  });
});
