import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { renderRichText } from "./richText";

afterEach(cleanup);

describe("renderRichText", () => {
  it("shows HTML from the user as text, not as elements", () => {
    const { container } = render(<p>{renderRichText('<img src="x" onerror="alert(1)">')}</p>);
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).toBe('<img src="x" onerror="alert(1)">');
  });

  it("makes **text** bold", () => {
    const { container } = render(<p>{renderRichText("a **b** c")}</p>);
    expect(container.querySelector("strong")?.textContent).toBe("b");
  });

  it("turns a new line into <br>", () => {
    const { container } = render(<p>{renderRichText("first\nsecond")}</p>);
    expect(container.querySelectorAll("br")).toHaveLength(1);
    expect(container.textContent).toBe("firstsecond");
  });

  it("leaves text without ** unchanged", () => {
    const { container } = render(<p>{renderRichText("just text")}</p>);
    expect(container.querySelector("strong")).toBeNull();
    expect(container.textContent).toBe("just text");
  });

  it("makes the rest bold when ** is not closed", () => {
    const { container } = render(<p>{renderRichText("a **b")}</p>);
    expect(container.querySelector("strong")?.textContent).toBe("b");
    expect(container.textContent).toBe("a b");
  });
});
