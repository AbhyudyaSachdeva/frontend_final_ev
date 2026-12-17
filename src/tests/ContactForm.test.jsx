import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ContactForm from "../pages/ContactForm";

describe("ContactForm", () => {
  it("shows validation errors when submitted empty", () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: /submit feedback/i }));

    expect(screen.getByText("Full name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email address is required.")).toBeInTheDocument();
    expect(screen.getByText("Please select a category.")).toBeInTheDocument();
  });

  it("submits successfully when all fields are valid", () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Alex Johnson" } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: "alex@example.com" } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: "Great movie app" } });
    fireEvent.change(screen.getByLabelText(/category/i), { target: { value: "feedback" } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Really enjoying the clean UI and fast watchlist feature." },
    });
    fireEvent.click(screen.getByRole("button", { name: "5 star" }));
    fireEvent.click(screen.getByRole("button", { name: /submit feedback/i }));

    expect(screen.getByText("Thank you for your feedback!")).toBeInTheDocument();
  });
});
