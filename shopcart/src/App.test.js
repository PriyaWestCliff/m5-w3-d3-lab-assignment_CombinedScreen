import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders Shop 2 React heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/Shop 2/i);
  expect(headingElement).toBeInTheDocument();
});