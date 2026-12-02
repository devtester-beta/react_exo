import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Greeting from "./Greeting";


test("tester le rendu", ()=>{
    render(<Greeting />);
expect(screen.getByRole("heading", {level: 1})).toHaveTextContent(
  "Bienvenue dans notre restaurant",
);
})
