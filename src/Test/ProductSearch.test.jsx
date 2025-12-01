import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import ProductSearch from "../components/ProductSearch";

describe("ProductSearch Component", () => {
  beforeEach(() => {
    // Resetear fetch antes de cada prueba
    global.fetch = vi.fn();
  });

  test("muestra sugerencias cuando hay resultados", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ([
        { id: 1, name: "Galleta Oreo", category: "Dulces", price: 1500, imageUrl: "/galleta.jpg" }
      ])
    });

    render(
      <BrowserRouter>
        <ProductSearch />
      </BrowserRouter>
    );

    const input = screen.getByPlaceholderText(/Buscar/i);
    
    fireEvent.change(input, { target: { value: "gal" } });

    await waitFor(() => {
      expect(screen.getByText("Galleta Oreo")).toBeInTheDocument();
    });
  });

  test("muestra mensaje 'No se encontraron productos' cuando no hay resultados", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => []
    });

    render(
      <BrowserRouter>
        <ProductSearch />
      </BrowserRouter>
    );

    const input = screen.getByPlaceholderText(/Buscar/i);
    fireEvent.change(input, { target: { value: "xxxxx" } });

    await waitFor(() => {
      expect(screen.getByText(/No se encontraron productos/i)).toBeInTheDocument();
    });
  });
});
