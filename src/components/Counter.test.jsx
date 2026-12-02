import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import Counter from "./Counter";

test("tester le increment userEvent", async () => {
  render(<Counter />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Count : 0",
  );
  const user = userEvent.setup();
  const buttonInc = screen.getByRole("button", { name: "Incrementer" });
  await user.click(buttonInc);
  await user.click(buttonInc);
  await user.click(buttonInc);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Count : 3",
  );
});

test("tester le decremente userEvent", async () => {
  render(<Counter />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Count : 0",
  );
  const user = userEvent.setup();
  const buttonInc = screen.getByRole("button", { name: "Incrementer" });
  const buttonDec = screen.getByRole("button", { name: "Decrementer" });
  
  await user.click(buttonDec);
  await user.click(buttonInc);
  await user.click(buttonDec);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Count : 0",
  );
});
