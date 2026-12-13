import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

afterEach(cleanup);
import { ChipPopover } from "../components/ChipPopover";
import styleCss from "../style.css?raw";
import themeCss from "../theme.css?raw";
import { ThemeProvider, useTheme, useThemeRoot, type Theme } from "./ThemeContext";

function RootProbe() {
  const root = useThemeRoot();
  return <span data-testid="probe" data-root={root === document.documentElement ? "html" : root.className} />;
}

function Toggle() {
  const { toggle } = useTheme();
  return <button onClick={toggle}>toggle</button>;
}

function Chip() {
  return (
    <ChipPopover info={{ code: "W01", name: "World one" }}>
      <span>chip</span>
    </ChipPopover>
  );
}

function EmbeddingHost({ theme }: { theme: Theme }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <div ref={setContainer} className="mc-embed mc-scope">
      <ThemeProvider target={container} theme={theme}>
        <RootProbe />
        <Chip />
      </ThemeProvider>
    </div>
  );
}

function StandaloneShell() {
  const { registerScope } = useTheme();
  return (
    <div className="mc-app mc-scope" ref={registerScope}>
      <RootProbe />
      <Toggle />
    </div>
  );
}

describe("ThemeProvider embedded in a host page", () => {
  beforeEach(() => document.documentElement.setAttribute("data-theme", "paper"));
  afterEach(() => document.documentElement.removeAttribute("data-theme"));

  it("keeps the host's data-theme on <html> through mount, switches and unmount", () => {
    const view = render(<EmbeddingHost theme="light" />);
    expect(document.documentElement.getAttribute("data-theme")).toBe("paper");
    view.rerender(<EmbeddingHost theme="dark" />);
    expect(document.documentElement.getAttribute("data-theme")).toBe("paper");
    view.rerender(<EmbeddingHost theme="light" />);
    expect(document.documentElement.getAttribute("data-theme")).toBe("paper");
    view.unmount();
    expect(document.documentElement.getAttribute("data-theme")).toBe("paper");
  });

  it("stamps the theme on the container and reads tokens from it", () => {
    const view = render(<EmbeddingHost theme="light" />);
    const container = view.container.querySelector(".mc-embed")!;
    expect(container.getAttribute("data-theme")).toBe("light");
    expect(screen.getByTestId("probe").dataset.root).toBe("mc-embed mc-scope");
    view.rerender(<EmbeddingHost theme="dark" />);
    expect(container.getAttribute("data-theme")).toBe("dark");
  });

  it("renders nothing while the target is still null", () => {
    render(
      <ThemeProvider target={null}>
        <RootProbe />
      </ThemeProvider>,
    );
    expect(screen.queryByTestId("probe")).toBeNull();
    expect(document.documentElement.getAttribute("data-theme")).toBe("paper");
  });

  it("opens a chip popover inside the embed's scope", () => {
    const view = render(<EmbeddingHost theme="dark" />);
    act(() => {
      fireEvent.focus(screen.getByText("chip"));
    });
    const pop = screen.getByRole("tooltip");
    expect(pop.closest(".mc-embed.mc-scope")).toBe(view.container.querySelector(".mc-embed"));
    expect(pop.closest("[data-theme]")?.getAttribute("data-theme")).toBe("dark");
  });
});

describe("ThemeProvider in the standalone app", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => document.documentElement.removeAttribute("data-theme"));

  it("themes <html> as before and also stamps the registered scope", () => {
    render(
      <ThemeProvider defaultTheme="light">
        <StandaloneShell />
      </ThemeProvider>,
    );
    const scope = document.querySelector(".mc-app")!;
    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
    expect(scope.getAttribute("data-theme")).toBe("light");
    expect(screen.getByTestId("probe").dataset.root).toBe("mc-app mc-scope");
    fireEvent.click(screen.getByText("toggle"));
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(scope.getAttribute("data-theme")).toBe("dark");
  });
});

describe("scoped dark selectors", () => {
  it.each([
    ["style.css", styleCss],
    ["theme.css", themeCss],
  ])("%s never lets a bare ancestor data-theme reach into .mc-scope", (_name, sheet) => {
    expect(sheet).not.toMatch(/(^|[\s,])\[data-theme="(dark|light)"\]\s+\.mc-scope/m);
  });
});
