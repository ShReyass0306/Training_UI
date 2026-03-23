import React from "react"; // Added this to fix "React is not defined"
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PaginationTable from "./PaginationTable";
import "@testing-library/jest-dom";

// Mock Product Data
const mockProducts = [
  { id: 1, name: "Laptop", description: "Gaming Laptop", price: 50000 },
  { id: 2, name: "Phone", description: "iPhone 15", price: 80000 },
];

describe("PaginationTable Component", () => {
  beforeEach(() => {
    // Mocking global.fetch is more reliable in Jest/JSDOM environments
    window.fetch = jest.fn();
    
    // Mock window.confirm for delete operations
    window.confirm = jest.fn(() => true);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  test("should fetch and display products on mount", async () => {
    (window.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    });

    render(<PaginationTable />);

    // Verify Title
    expect(screen.getByText(/Product Management/i)).toBeInTheDocument();

    // Verify if Laptop and Phone appear in the table
    // We use findByText because the table updates after the async fetch
    expect(await screen.findByText("Laptop")).toBeInTheDocument();
    expect(screen.getByText("iPhone 15")).toBeInTheDocument();
    
    expect(window.fetch).toHaveBeenCalledWith("http://localhost:3000/api/products");
  });

  test("should filter table rows when searching", async () => {
    (window.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    });

    render(<PaginationTable />);
    
    const searchInput = await screen.findByPlaceholderText(/Search.../i);
    
    // Type 'Phone' in search
    fireEvent.change(searchInput, { target: { value: "Phone" } });

    // Laptop should be filtered out
    expect(screen.queryByText("Laptop")).not.toBeInTheDocument();
    expect(screen.getByText("iPhone 15")).toBeInTheDocument();
  });

  test("should open Add Product dialog and call API on submit", async () => {
    (window.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, json: async () => mockProducts }) // GET on mount
      .mockResolvedValueOnce({ ok: true }); // POST on save

    render(<PaginationTable />);

    const addButton = screen.getByRole("button", { name: /Add Product/i });
    fireEvent.click(addButton);

    // Fill form using Label text
    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Tablet" } });
    fireEvent.change(screen.getByLabelText(/Description/i), { target: { value: "New Tab" } });
    fireEvent.change(screen.getByLabelText(/Price/i), { target: { value: "20000" } });

    const submitBtn = screen.getByRole("button", { name: /Create/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(window.fetch).toHaveBeenCalledWith(
        "http://localhost:3000/api/products",
        expect.objectContaining({ 
          method: "POST",
          body: JSON.stringify({ name: "Tablet", description: "New Tab", price: 20000 })
        })
      );
    });
  });

  test("should open Edit Product dialog with existing data", async () => {
    (window.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockProducts,
    });

    render(<PaginationTable />);

    // The component needs aria-label={`edit-${row.id}`} on the IconButton to find it
    const editBtn = await screen.findByLabelText("edit-1");
    fireEvent.click(editBtn);

    // Verify dialog opens with correct name
    const nameInput = screen.getByLabelText(/Name/i) as HTMLInputElement;
    expect(nameInput.value).toBe("Laptop");
  });

  test("should call delete API when delete button is clicked and confirmed", async () => {
    (window.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, json: async () => mockProducts }) // GET
      .mockResolvedValueOnce({ ok: true }); // DELETE

    render(<PaginationTable />);

    // The component needs aria-label={`delete-${row.id}`} on the IconButton to find it
    const deleteBtn = await screen.findByLabelText("delete-1");
    fireEvent.click(deleteBtn);

    expect(window.confirm).toHaveBeenCalled();
    await waitFor(() => {
      expect(window.fetch).toHaveBeenCalledWith(
        "http://localhost:3000/api/products/1",
        expect.objectContaining({ method: "DELETE" })
      );
    });
  });
});