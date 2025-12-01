import { describe, test, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from '../components/CartContext.jsx';

describe('CartContext', () => {
  test('agrega un producto al carrito', () => {
    const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart({ id: 1, nombre: 'Producto 1', precio: 100 });
    });

    expect(result.current.cart.length).toBe(1);
    expect(result.current.cart[0].cantidad).toBe(1);
  });

  test('incrementa la cantidad si el producto ya existe', () => {
    const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart({ id: 1, nombre: 'Producto', precio: 50 });
      result.current.addToCart({ id: 1, nombre: 'Producto', precio: 50 });
    });

    expect(result.current.cart[0].cantidad).toBe(2);
  });

  test('elimina un producto del carrito', () => {
    const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart({ id: 1, nombre: 'Producto', precio: 50 });
      result.current.removeFromCart(1);
    });

    expect(result.current.cart.length).toBe(0);
  });

  test('limpia el carrito completamente', () => {
    const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart({ id: 1, nombre: 'Producto', precio: 50 });
      result.current.addToCart({ id: 2, nombre: 'Producto 2', precio: 70 });
      result.current.clearCart();
    });

    expect(result.current.cart).toEqual([]);
  });
});
