import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationBadge } from "../ToolInvocationBadge";

afterEach(() => {
  cleanup();
});

function makeTool(
  toolName: string,
  args: Record<string, unknown>,
  state: string = "result",
  result: unknown = "ok"
) {
  return { toolName, args, state, result };
}

// str_replace_editor labels

test("shows 'Creating <filename>' for str_replace_editor create command", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "create", path: "src/components/Button.tsx" })}
    />
  );
  expect(screen.getByText("Creating Button.tsx")).toBeDefined();
});

test("shows 'Editing <filename>' for str_replace_editor str_replace command", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "str_replace", path: "src/App.jsx" })}
    />
  );
  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("shows 'Editing <filename>' for str_replace_editor insert command", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "insert", path: "src/index.ts" })}
    />
  );
  expect(screen.getByText("Editing index.ts")).toBeDefined();
});

test("shows 'Reading <filename>' for str_replace_editor view command", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "view", path: "src/utils.ts" })}
    />
  );
  expect(screen.getByText("Reading utils.ts")).toBeDefined();
});

test("shows 'Reverting <filename>' for str_replace_editor undo_edit command", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "undo_edit", path: "src/Card.tsx" })}
    />
  );
  expect(screen.getByText("Reverting Card.tsx")).toBeDefined();
});

// file_manager labels

test("shows 'Deleting <filename>' for file_manager delete command", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("file_manager", { command: "delete", path: "src/Old.tsx" })}
    />
  );
  expect(screen.getByText("Deleting Old.tsx")).toBeDefined();
});

test("shows rename label with arrow for file_manager rename command", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("file_manager", { command: "rename", path: "src/Old.tsx", new_path: "src/New.tsx" })}
    />
  );
  expect(screen.getByText("Renaming Old.tsx → New.tsx")).toBeDefined();
});

// Unknown tool falls back to toolName

test("falls back to toolName for unknown tools", () => {
  render(
    <ToolInvocationBadge
      tool={makeTool("unknown_tool", {})}
    />
  );
  expect(screen.getByText("unknown_tool")).toBeDefined();
});

// Loading vs done state

test("shows spinner when state is not result", () => {
  const { container } = render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "create", path: "App.tsx" }, "call", undefined)}
    />
  );
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows green dot when state is result with a result value", () => {
  const { container } = render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "create", path: "App.tsx" }, "result", "ok")}
    />
  );
  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector(".animate-spin")).toBeNull();
});

test("shows spinner when result is null", () => {
  const { container } = render(
    <ToolInvocationBadge
      tool={makeTool("str_replace_editor", { command: "create", path: "App.tsx" }, "result", null)}
    />
  );
  expect(container.querySelector(".animate-spin")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});
