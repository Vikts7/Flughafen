import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import AdminAddFlight from "./AdminAddFlight";
import { BrowserRouter } from "react-router-dom";
import api from "../api/api";

vi.mock("../api/api", () => ({
  default: {
    post: vi.fn(() => Promise.resolve({ data: {} })),
  },
}));

test("submits flight form correctly", async () => {
  render(
    <BrowserRouter>
      <AdminAddFlight />
    </BrowserRouter>,
  );

  fireEvent.change(screen.getByPlaceholderText("From"), {
    target: { value: "New York" },
  });

  fireEvent.click(screen.getByText("Add Flight"));

  await waitFor(() => {
    expect(api.post).toHaveBeenCalled();
  });
});
