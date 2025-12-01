import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/admin.css';

// ===========================================
// CRÍTICO: URLs DE BACKEND DIRECTAS
// ===========================================
// Servicio de Productos (Puerto 8082)
const PRODUCTS_API_BASE_URL = "http://localhost:8082/api/v1/products"; 
// Servicio de Autenticación (Puerto 8081) - para usuarios admin
const USERS_API_BASE_URL = "http://localhost:8081/api/v1/admin/users"; 

// ───────────────────────────────────────────
//  TAB: PRODUCTS
// ───────────────────────────────────────────
function ProductsTab() {
    const [productos, setProductos] = useState([]);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', price: '', image: '', description: '' });
    const token = localStorage.getItem("token");

    // 1. Cargar productos desde el backend (API ADMIN)
    useEffect(() => {
        async function fetchAdminProducts() {
            try {
                const res = await fetch(`${PRODUCTS_API_BASE_URL}/admin`, {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (!res.ok) throw new Error("Error al obtener productos del admin");

                const data = await res.json();
                
                const productsFormatted = data.map(p => ({
                    id: p.id,
                    name: p.name,
                    image: p.image || '/img/logo1.png',
                    price: Number(p.price) || 0,
                    description: p.description || ''
                }));
                
                setProductos(productsFormatted);
            } catch (err) {
                console.error("Error cargando productos para admin:", err);
                const stored = JSON.parse(localStorage.getItem('admin_productos'));
                setProductos(stored || []);
            }
        }
        fetchAdminProducts();
    }, [token]);


    // 2. Guardar productos en localStorage (como fallback)
    useEffect(() => {
        localStorage.setItem('admin_productos', JSON.stringify(productos));
    }, [productos]);
    
    // 3. Modificar handleAdd
    const handleAdd = async () => {
        const nuevo = {
            name: form.name || 'Sin nombre',
            image: form.image || '/img/logo1.png',
            price: Number(form.price) || 0, 
            description: form.description || ''
        };
        
        try {
            const res = await fetch(`${PRODUCTS_API_BASE_URL}/admin`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(nuevo)
            });

            if (!res.ok) throw new Error("Error al crear producto");

            const savedProduct = await res.json();
            
            const productForState = {
                ...savedProduct,
                price: Number(savedProduct.price) || 0
            };
            
            setProductos([productForState, ...productos]);
            setForm({ name: '', price: '', image: '', description: '' });
        } catch (err) {
            console.error("Fallo al agregar producto:", err);
            alert("No se pudo agregar el producto. ¿Está el backend funcionando?");
        }
    };
    
    // 4. Modificar handleSaveEdit
    const handleSaveEdit = async () => {
        const updatedData = {
            name: form.name,
            image: form.image,
            price: Number(form.price) || 0,
            description: form.description
        };

        try {
            const res = await fetch(`${PRODUCTS_API_BASE_URL}/admin/${editing}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(updatedData)
            });

            if (!res.ok) throw new Error("Error al actualizar producto");

            const updatedProduct = await res.json();
            
            setProductos(productos.map(p =>
                p.id === editing
                    ? { ...updatedProduct, price: Number(updatedProduct.price) || 0 }
                    : p
            ));
            
            setEditing(null);
            setForm({ name: '', price: '', image: '', description: '' });
        } catch (err) {
            console.error("Fallo al guardar edición:", err);
            alert("No se pudo guardar la edición. ¿Token válido?");
        }
    };
    
    // 5. Modificar handleDelete CON CONFIRMACIÓN
    const handleDelete = async (id) => {
        // --- INICIO CONFIRMACIÓN ---
        const confirmacion = window.confirm("⚠️ ¿Estás seguro de que deseas eliminar este producto?");
        if (!confirmacion) return; // Si cancela, no hace nada
        // --- FIN CONFIRMACIÓN ---

        try {
            const res = await fetch(`${PRODUCTS_API_BASE_URL}/admin/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            if (!res.ok && res.status !== 204) throw new Error("Error al eliminar producto");

            setProductos(productos.filter(p => p.id !== id));
        } catch (err) {
            console.error("Fallo al eliminar producto:", err);
            alert("No se pudo eliminar el producto.");
        }
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });


    const handleStartEdit = (p) => {
        setEditing(p.id);
        setForm({ name: p.name, price: p.price.toString(), image: p.image, description: p.description || '' });
    };

    const handleCancelEdit = () => {
        setEditing(null);
        setForm({ name: '', price: '', image: '', description: '' });
    };

    return (
        <div>
            <h4>Productos</h4>
            <div className="admin-form mb-3 d-flex gap-2 flex-wrap">
                <input name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Nombre" />
                <input name="price" value={form.price} onChange={handleChange} className="form-control" type="number" step="0.01" placeholder="Precio (número)" />
                <input name="image" value={form.image} onChange={handleChange} className="form-control" placeholder="Ruta imagen" />
                <input name="description" value={form.description} onChange={handleChange} className="form-control" placeholder="Descripción (opcional)" />
                {editing ? (
                <>
                    <button className="btn btn-pink" onClick={handleSaveEdit}>Guardar</button>
                    <button className="btn btn-outline-secondary" onClick={handleCancelEdit}>Cancelar</button>
                </>
                ) : (
                <button className="btn btn-pink" onClick={handleAdd}>Agregar</button>
                )}
            </div>
        

            <div className="list-group">
                {productos.map(p => (
                <div key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                    <img src={p.image} alt={p.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8, marginRight: 12 }} />
                    <div>
                        <div className="fw-semibold">{p.name}</div>
                        <small className="text-muted">${(p.price || 0).toLocaleString()}</small>
                    </div>
                    </div>
                    <div>
                    <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => handleStartEdit(p)}>Editar</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Eliminar</button>
                    </div>
                </div>
                ))}
            </div>
        </div>
    );
}


// ───────────────────────────────────────────
//  TAB: USERS
// ───────────────────────────────────────────
function UsersTab() {
    const [users, setUsers] = useState([]);
    const [userForm, setUserForm] = useState({ nombre: '', email: '' });
    const [editingUser, setEditingUser] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {
        async function cargarUsuarios() {
        try {
            const res = await fetch(USERS_API_BASE_URL, { 
            headers: {
                "Authorization": `Bearer ${token}`
            }
            });

            if (!res.ok) throw new Error("Error al obtener usuarios");

            const data = await res.json();
            setUsers(data);
        } catch (err) {
            console.error("Error cargando usuarios:", err);
        }
        }

        cargarUsuarios();
    }, [token]);

    const handleUserChange = (e) =>
        setUserForm({ ...userForm, [e.target.name]: e.target.value });

    const handleEditUser = (u) => {
        setEditingUser(u.id);
        setUserForm({ nombre: u.firstname, email: u.username });
    };

    const handleSaveUser = async () => {
        try {
        const body = {
            firstname: userForm.nombre, 
            username: userForm.email
        };

        const res = await fetch(`${USERS_API_BASE_URL}/${editingUser}`, {
            method: "PUT",
            headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(body)
        });

        if (!res.ok) throw new Error("Error actualizando usuario");

        const updated = await res.json();
        setUsers(users.map(u => u.id === editingUser ? updated : u));

        setEditingUser(null);
        setUserForm({ nombre: '', email: '' });

        } catch (err) {
        console.error("Error guardando usuario:", err);
        }
    };

    // 5. Modificar handleDeleteUser CON CONFIRMACIÓN
    const handleDeleteUser = async (id) => {
        // --- INICIO CONFIRMACIÓN ---
        const confirmacion = window.confirm("⚠️ ¿Estás seguro de que deseas eliminar este usuario?");
        if (!confirmacion) return; // Si cancela, no hace nada
        // --- FIN CONFIRMACIÓN ---

        try {
            const res = await fetch(`${USERS_API_BASE_URL}/${id}`, {
                method: "DELETE",
                headers: {
                "Authorization": `Bearer ${token}`
                }
            });

            if (!res.ok && res.status !== 204) throw new Error("Error eliminando usuario");

            setUsers(users.filter(u => u.id !== id));

        } catch (err) {
        console.error("Error eliminando usuario:", err);
        }
    };

    const handleCancelEditUser = () => {
        setEditingUser(null);
        setUserForm({ nombre: '', email: '' });
    };

    return (
        <div>
            <h4>Usuarios</h4>

            {editingUser && <p>Editando usuario #{editingUser}</p>}

            <div className="admin-form mb-3 d-flex gap-2 flex-wrap">
                <input name="nombre" value={userForm.nombre} onChange={handleUserChange} className="form-control" placeholder="Nombre" />
                <input name="email" value={userForm.email} onChange={handleUserChange} className="form-control" placeholder="Email" />

                {editingUser ? (
                <>
                    <button className="btn btn-pink" onClick={handleSaveUser}>Guardar</button>
                    <button className="btn btn-outline-secondary" onClick={handleCancelEditUser}>Cancelar</button>
                </>
                ) : (
                <p className="text-muted">Selecciona un usuario para editar</p>
                )}
            </div>

            {users.length === 0 ? (
                <p className="text-muted">No hay usuarios en la base de datos.</p>
            ) : (
                <div className="list-group">
                {users.map(u => (
                    <div key={u.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                        <div className="fw-semibold">{u.firstname} {u.lastname}</div>
                        <small className="text-muted">{u.username}</small>
                    </div>
                    <div>
                        <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => handleEditUser(u)}>Editar</button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDeleteUser(u.id)}>Eliminar</button>
                    </div>
                    </div>
                ))}
                </div>
            )}
        </div>
    );
}


// ───────────────────────────────────────────
//  TAB: ORDERS
// ───────────────────────────────────────────
function OrdersTab() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        
        const stored = JSON.parse(localStorage.getItem('orders')) || [];
        setOrders(stored.reverse());
    }, []);

    return (
        <div>
            <h4>Historial de compras</h4>
            {orders.length === 0 ? (
                <p className="text-muted">No hay órdenes.</p>
            ) : (
                <div className="list-group">
                {orders.map(o => (
                    <div key={o.id} className="list-group-item">
                    <div className="d-flex justify-content-between">
                        <div>
                        <div className="fw-semibold">Orden #{o.id}</div>
                        <small className="text-muted">{new Date(o.date).toLocaleString()}</small>
                        </div>
                        <div className="fw-semibold">${o.total.toLocaleString()}</div>
                    </div>
                    <div className="mt-2">
                        <small className="text-muted">Comprador: {o.buyer?.nombre || o.buyer?.email}</small>
                    </div>
                    </div>
                ))}
                </div>
            )}
        </div>
    );
}


// ───────────────────────────────────────────
//  PANEL ADMIN PRINCIPAL
// ───────────────────────────────────────────
export default function AdminPanel() {
    const [tab, setTab] = useState('products');
    const navigate = useNavigate();

    // *** VALIDACIÓN DE ADMIN ***
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user'));
        const token = localStorage.getItem('token');
        
        // Comprobar si el rol incluye ADMIN
        const isAdmin = user?.role?.toUpperCase().includes("ADMIN"); 
        
        if (!token || !isAdmin) {
            navigate('/mi-cuenta');
        }
    }, [navigate]);

    return (
        <div className="container-admin d-flex justify-content-center">
            <div className="container col-12 col-md-8 col-lg-6 mt-4"> 
                <h2 className="mb-4 text-center">Panel de Administración</h2>
                <div className="mb-4 d-flex justify-content-center">
                    <button className={`btn ${tab==='products'?'btn-pink':'btn-outline-secondary'} me-2`} onClick={() => setTab('products')}>Productos</button>
                    <button className={`btn ${tab==='users'?'btn-pink':'btn-outline-secondary'} me-2`} onClick={() => setTab('users')}>Usuarios</button>
                    <button className={`btn ${tab==='orders'?'btn-pink':'btn-outline-secondary'}`} onClick={() => setTab('orders')}>Historial de compras</button>
                </div>

                <div className="card shadow p-4 text-start"> 
                    {tab === 'products' && <ProductsTab />}
                    {tab === 'users' && <UsersTab />}
                    {tab === 'orders' && <OrdersTab />}
                </div>
            </div>
        </div>
    );
}