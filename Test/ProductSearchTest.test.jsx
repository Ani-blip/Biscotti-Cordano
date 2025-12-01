/*import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductSearch from './ProductSearchTest';
import { searchProducts } from '../utils/productApi';

// Mock de searchProducts
jest.mock('../utils/productApi', () => ({
  searchProducts: jest.fn()
}));

// Mock de useNavigate
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  BrowserRouter: ({ children }) => <div>{children}</div>,
  useNavigate: () => mockNavigate,
}));

// Wrapper con Router
const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

// Datos de prueba
const mockProducts = [
  {
    id: 1,
    name: 'Laptop HP',
    category: 'Computadores',
    price: 599990,
    stock: 5,
    imageUrl: '/laptop.jpg'
  },
  {
    id: 2,
    name: 'Mouse Logitech',
    category: 'Accesorios',
    price: 29990,
    stock: 0,
    imageUrl: '/mouse.jpg'
  }
];

describe('ProductSearch - Unit Tests', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
    searchProducts.mockReset();
  });

  describe('Renderizado inicial', () => {
    test('debe renderizar el input de búsqueda', () => {
      renderWithRouter(<ProductSearch />);
      const input = screen.getByPlaceholderText('Buscar productos...');
      expect(input).toBeInTheDocument();
    });

    test('debe renderizar el botón de búsqueda', () => {
      renderWithRouter(<ProductSearch />);
      const button = screen.getByRole('button', { name: /buscar/i });
      expect(button).toBeInTheDocument();
    });

    test('el input debe estar vacío inicialmente', () => {
      renderWithRouter(<ProductSearch />);
      const input = screen.getByPlaceholderText('Buscar productos...');
      expect(input).toHaveValue('');
    });
  });

  describe('Interacción con el input', () => {
    test('debe actualizar el valor al escribir', () => {
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      expect(input).toHaveValue('laptop');
    });

    test('no debe buscar con menos de 2 caracteres', async () => {
      jest.useFakeTimers();
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'a' } });
      
      jest.advanceTimersByTime(300);
      
      expect(searchProducts).not.toHaveBeenCalled();
      
      jest.useRealTimers();
    });

    test('debe aplicar debounce de 300ms', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue(mockProducts);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      expect(searchProducts).not.toHaveBeenCalled();
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(searchProducts).toHaveBeenCalledWith('laptop');
      });
      
      jest.useRealTimers();
    });
  });

  describe('Búsqueda de productos', () => {
    test('debe llamar a searchProducts con el término correcto', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue(mockProducts);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'mouse' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(searchProducts).toHaveBeenCalledWith('mouse');
      });
      
      jest.useRealTimers();
    });

    test('debe mostrar indicador de carga', async () => {
      jest.useFakeTimers();
      
      // Mock que nunca se resuelve para simular carga
      searchProducts.mockImplementation(() => new Promise(() => {}));
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText('Buscando...')).toBeInTheDocument();
      });
      
      jest.useRealTimers();
    });

    test('debe manejar errores en la búsqueda', async () => {
      jest.useFakeTimers();
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      
      searchProducts.mockRejectedValue(new Error('Error de red'));
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(consoleErrorSpy).toHaveBeenCalled();
      });
      
      consoleErrorSpy.mockRestore();
      jest.useRealTimers();
    });
  });

  describe('Sugerencias', () => {
    test('debe mostrar sugerencias con resultados', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue(mockProducts);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText('Laptop HP')).toBeInTheDocument();
      });
      
      await waitFor(() => {
        expect(screen.getByText('Mouse Logitech')).toBeInTheDocument();
      });
      
      jest.useRealTimers();
    });

    test('debe limitar a 5 sugerencias máximo', async () => {
      jest.useFakeTimers();
      
      const manyProducts = Array.from({ length: 10 }, (_, i) => ({
        id: i,
        name: `Producto ${i}`,
        category: 'Test',
        price: 10000,
        stock: 5,
        imageUrl: '/test.jpg'
      }));
      
      searchProducts.mockResolvedValue(manyProducts);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'producto' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText('Producto 0')).toBeInTheDocument();
      });
      
      // Verificar que solo hay 5 sugerencias
      const allButtons = screen.getAllByRole('button');
      const suggestionButtons = allButtons.filter(btn => 
        btn.classList.contains('list-group-item')
      );
      expect(suggestionButtons.length).toBeLessThanOrEqual(5);
      
      jest.useRealTimers();
    });

    test('debe mostrar mensaje cuando no hay resultados', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue([]);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'xyz123' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText(/No se encontraron productos/)).toBeInTheDocument();
      });
      
      jest.useRealTimers();
    });

    test('debe ocultar sugerencias al perder foco', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue(mockProducts);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText('Laptop HP')).toBeInTheDocument();
      });
      
      // Simular pérdida de foco
      fireEvent.blur(input);
      jest.advanceTimersByTime(200);
      
      await waitFor(() => {
        expect(screen.queryByText('Laptop HP')).not.toBeInTheDocument();
      });
      
      jest.useRealTimers();
    });
  });

  describe('Formato y visualización', () => {
    test('debe formatear precios en CLP', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue([mockProducts[0]]);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        // Buscar el precio formateado (puede tener espacios)
        const priceElement = screen.getByText(/599.*990/);
        expect(priceElement).toBeInTheDocument();
      });
      
      jest.useRealTimers();
    });

    test('debe mostrar "En stock" para productos disponibles', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue([mockProducts[0]]);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText('En stock')).toBeInTheDocument();
      });
      
      jest.useRealTimers();
    });

    test('debe mostrar "Agotado" para productos sin stock', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue([mockProducts[1]]);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'mouse' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText('Agotado')).toBeInTheDocument();
      });
      
      jest.useRealTimers();
    });
  });

  describe('Navegación', () => {
    test('debe navegar al hacer submit del formulario', () => {
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      const form = input.closest('form');
      fireEvent.submit(form);
      
      expect(mockNavigate).toHaveBeenCalledWith('/productos?search=laptop');
    });

    test('debe navegar al hacer click en una sugerencia', async () => {
      jest.useFakeTimers();
      searchProducts.mockResolvedValue(mockProducts);
      
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: 'laptop' } });
      
      jest.advanceTimersByTime(300);
      
      await waitFor(() => {
        expect(screen.getByText('Laptop HP')).toBeInTheDocument();
      });
      
      const suggestion = screen.getByText('Laptop HP').closest('button');
      fireEvent.click(suggestion);
      
      expect(mockNavigate).toHaveBeenCalledWith('/producto/1');
      
      jest.useRealTimers();
    });

    test('no debe navegar con búsqueda vacía', () => {
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      const form = input.closest('form');
      
      fireEvent.submit(form);
      
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    test('no debe navegar con solo espacios en blanco', () => {
      renderWithRouter(<ProductSearch />);
      
      const input = screen.getByPlaceholderText('Buscar productos...');
      fireEvent.change(input, { target: { value: '   ' } });
      
      const form = input.closest('form');
      fireEvent.submit(form);
      
      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });
}); */