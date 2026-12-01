import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { AssessmentPage } from "@/routes/index";
import { STORAGE_KEY } from "@/lib/cesc-exam";

const correctChoices = ["B", "C", "C", "B", "B", "C", "D", "D", "B", "C"];

describe("CESC single-attempt assessment", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("requires answers, locks confirmed items, scores the exam, and restores the completed attempt", async () => {
    render(<AssessmentPage />);

    fireEvent.click(screen.getByRole("button", { name: /start single-attempt exam/i }));
    fireEvent.click(screen.getByRole("button", { name: /confirm & next question/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("Please select an answer option");

    const firstChoice = screen.getByRole("radio", { name: /^B\./i });
    fireEvent.click(firstChoice);
    fireEvent.change(screen.getByLabelText(/brief explanation/i), {
      target: { value: "Shared daily relationships shape community life." },
    });
    fireEvent.click(screen.getByRole("button", { name: /confirm & next question/i }));

    fireEvent.click(screen.getByRole("button", { name: /review previous/i }));
    expect(screen.getByRole("radio", { name: /^B\./i })).toBeDisabled();
    expect(screen.getByLabelText(/brief explanation/i)).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /confirm & next question/i }));

    for (const [index, choice] of correctChoices.entries()) {
      if (index === 0) continue;
      if (index === correctChoices.length - 1) {
        fireEvent.click(screen.getByRole("button", { name: /confirm & submit exam/i }));
        expect(screen.getByRole("alert")).toHaveTextContent("Unanswered item(s): #10");
        expect(screen.getByRole("radio", { name: /^C\./i })).toBeEnabled();
      }
      fireEvent.click(screen.getByRole("radio", { name: new RegExp(`^${choice}\\.`, "i") }));
      const actionName = index === correctChoices.length - 1 ? /confirm & submit exam/i : /confirm & next question/i;
      fireEvent.click(screen.getByRole("button", { name: actionName }));
    }

    expect(await screen.findByText(/official assessment summary/i)).toBeInTheDocument();
    expect(screen.getByText(/10 out of 10/i)).toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toContain('"score":10');

    cleanup();
    render(<AssessmentPage />);
    await waitFor(() => expect(screen.getByText(/official assessment summary/i)).toBeInTheDocument());
    expect(screen.queryByRole("button", { name: /start single-attempt exam/i })).not.toBeInTheDocument();
    expect(screen.getByText(/retakes disabled on this browser/i)).toBeInTheDocument();
  });
});