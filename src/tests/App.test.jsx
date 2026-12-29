import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";

vi.mock("../features/auth/context/AuthContext", () => ({
  useAuth: () => ({
    user: {
      name: "Test User",
      email: "test@example.com",
      role: "user",
    },
    logout: vi.fn(),
  }),
}));

describe("AppLayout", () => {
  it("renders the application title", () => {
    render(
      <MemoryRouter>
        <AppLayout />
      </MemoryRouter>
    );

    expect(screen.getByText("FSD Exam Starter")).toBeInTheDocument();
  });

  it("renders the records navigation link", () => {
    render(
      <MemoryRouter>
        <AppLayout />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: "Records" })
    ).toHaveAttribute("href", "/records");
  });

  it("displays the logged-in user's information", () => {
    render(
      <MemoryRouter>
        <AppLayout />
      </MemoryRouter>
    );

    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByText("user")).toBeInTheDocument();
  });

  it("renders the logout button", () => {
    render(
      <MemoryRouter>
        <AppLayout />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("button", { name: "Logout" })
    ).toBeInTheDocument();
  });
});