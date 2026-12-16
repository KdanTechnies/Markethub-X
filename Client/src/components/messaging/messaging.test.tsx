import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ConversationWorkspace } from "./conversation-workspace";
import { MeetupProposalCard } from "./meetup-proposal-card";

describe("messaging and meetup interfaces", () => {
  it("renders disabled message controls until the conversation API is connected", () => {
    render(<ConversationWorkspace />);
    expect(screen.getByRole("textbox", { name: "Message" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Send message" })).toBeDisabled();
  });

  it("renders meetup details and keeps backend-dependent actions unavailable", () => {
    render(<MeetupProposalCard />);
    expect(screen.getByRole("region", { name: "Meetup status" })).toHaveTextContent("Meetup data is not loaded yet");
    expect(screen.getByText(/actions will appear only when supported/i)).toBeInTheDocument();
  });
});
