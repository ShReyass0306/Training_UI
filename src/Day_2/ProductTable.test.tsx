import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductTable from "./ProductTable";

// 1. Setup Mock Data
const mockProducts = [
  {
    id: "SKU-001",
    name: "Mechanical Keyboard",
    description: "Tactile wireless keyboard",
    price: 129.5,
    rating: 4.7,
  },
];

describe("ProductTable Component", () => {
  beforeEach(() => {
    // 2. Mocking fetch globally
    window.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockProducts),
      } as Response)
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders the title and table headers", async () => {
    render(<ProductTable />);
    
    // findByText handles the initial async gap when fetch starts
    const title = await screen.findByText(/Product Management/i);
    expect(title).toBeInTheDocument();

    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("Product Name")).toBeInTheDocument();
    expect(screen.getByText(/Price/i)).toBeInTheDocument();
  });

  test("fetches data and displays it in the table", async () => {
    render(<ProductTable />);

    // Wait for the data-driven content to appear
    const productName = await screen.findByText("Mechanical Keyboard");
    expect(productName).toBeInTheDocument();

    // Verify price formatting (.toFixed(2) in your component)
    expect(screen.getByText("129.50")).toBeInTheDocument();
    
    // Verify remaining fields
    expect(screen.getByText("Tactile wireless keyboard")).toBeInTheDocument();
    expect(screen.getByText("SKU-001")).toBeInTheDocument();
    expect(screen.getByText("4.7")).toBeInTheDocument();
  });

  test("handles fetch error gracefully", async () => {
    // Mock a failed network request
    const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    (window.fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.reject(new Error("API failure"))
    );

    render(<ProductTable />);

    // Verify that the error was caught and logged
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith("Error fetching data:", expect.any(Error));
    });

    consoleSpy.mockRestore();
  });
});