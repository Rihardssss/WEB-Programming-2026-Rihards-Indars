import { describe, expect, it } from "vitest";
import { validate, type FormValues } from "./validation";

const valid: FormValues = {
  title: "Portfolio",
  description: "A small portfolio site",
  category: "Frontend",
  dueDate: "2026-12-01",
  progress: "40",
};

describe("validate", () => {
  it("accepts a valid form and builds a project", () => {
    const result = validate(valid);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.progress).toBe(40);
    expect(result.project.status).toBe("active");
  });

  it("rejects a title shorter than 3 characters", () => {
    const result = validate({ ...valid, title: "ab" });
    expect(result).toEqual({ ok: false, errors: { title: "Title needs at least 3 characters." } });
  });

  it("accepts a title with exactly 3 characters", () => {
    expect(validate({ ...valid, title: "abc" }).ok).toBe(true);
  });

  it("marks progress 100 as done", () => {
    const result = validate({ ...valid, progress: "100" });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.project.status).toBe("done");
  });

  it("rejects a description longer than 200 characters", () => {
    const result = validate({ ...valid, description: "x".repeat(201) });
    expect(result).toEqual({ ok: false, errors: { description: "Description must be 200 characters or fewer." } });
  });

  it("rejects an unknown category", () => {
    const result = validate({ ...valid, category: "Python" });
    expect(result).toEqual({ ok: false, errors: { category: "Pick a category." } });
  });

  it.each(["", "-1", "101", "50.5", "abc"])("rejects progress %j", (progress) => {
    const result = validate({ ...valid, progress });
    expect(result).toEqual({ ok: false, errors: { progress: "Progress must be a whole number from 0 to 100." } });
  });
});
