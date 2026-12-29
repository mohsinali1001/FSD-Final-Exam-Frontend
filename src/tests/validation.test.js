import { describe, it, expect } from "vitest";
import {
  loginSchema,
  registerSchema,
  recordSchema,
} from "../utils/validationSchemas";

describe("Login validation", () => {
  it("accepts valid login data", () => {
    const result = loginSchema.safeParse({
      email: "test@example.com",
      password: "123456",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email", () => {
    const result = loginSchema.safeParse({
      email: "invalid-email",
      password: "123456",
    });

    expect(result.success).toBe(false);
  });
});

describe("Register validation", () => {
  it("accepts valid registration data", () => {
    const result = registerSchema.safeParse({
      name: "Test User",
      email: "test@example.com",
      password: "123456",
    });

    expect(result.success).toBe(true);
  });
});

describe("Record validation", () => {
  it("accepts valid record data", () => {
    const result = recordSchema.safeParse({
      title: "Test Record",
      description: "Test description",
      status: "active",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an empty title", () => {
    const result = recordSchema.safeParse({
      title: "",
      description: "Test description",
      status: "active",
    });

    expect(result.success).toBe(false);
  });
});