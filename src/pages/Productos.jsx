export default function Productos() {
  return (
    <div className="container m-5 pt-5">
      {/* Filtro lateral */}
      <div className="row">
        <div className="col-md-3">
          <div className="filter-section sticky-top" style={{ marginTop: '138px' }}>
            <p className="fw-bold mt-4">Filtrar por</p>
            <p className="fw-bold">Categoría de productos</p>

            {/* Checkboxes */}
            <div className="form-check mb-2">
              <input className="form-check-input" type="checkbox" id="checkNavidad" defaultChecked />
              <label className="form-check-label" htmlFor="checkNavidad">Galletas de Navidad</label>
            </div>
            <div className="form-check mb-2">
              <input className="form-check-input" type="checkbox" id="checkHalloween" />
              <label className="form-check-label" htmlFor="checkHalloween">Galletas de Halloween</label>
            </div>

            {/* Filtro por precio */}
            <p className="fs-5 fw-bold mt-4">Filtrar por precio</p>
            <div className="range-slider mb-4">
              <label htmlFor="customRange1">Rango de precios:</label>
              <input type="range" className="form-range" id="customRange1" />
              <div className="d-flex justify-content-between">
                <span>$0</span>
                <span>$50.000</span>
              </div>
            </div>

            <button className="btn btn-pink w-100 mt-3">Aplicar Filtros</button>
            <button className="btn btn-outline-secondary w-100 mt-2">Limpiar Filtros</button>
          </div>
        </div>

        {/* Columna de productos */}
        <div className="col-md-9" style={{ marginTop: '60px' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Nuestros Productos</h2>
            <div>
              <label htmlFor="ordenar">Ordenar por:</label>
              <select className="form-select form-select-sm" style={{ width: 'auto' }} id="ordenar">
                <option>Más relevantes</option>
                <option>Menor precio</option>
                <option>Mayor precio</option>
                <option>Más vendidos</option>
              </select>
            </div>
          </div>

          <div className="row" id="productos-container">
            {/* Producto 1 */}
            <div className="col-lg-4 col-md-6 mb-4" data-category="personalizado">
              <div className="card product-card h-100">
                <img src="/img/personalizado.jpg" className="card-img-top product-img" alt="Galletas Personalizadas" />
                <div className="card-body">
                  <h5 className="card-title">Galletas Personalizadas</h5>
                  <p className="card-text">Galletas decoradas con diseños personalizados según tu preferencia.</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="price">$190.00</span>
                    <a href="#" className="btn btn-pink btn-sm">
                      <i className="fas fa-shopping-cart"></i> Agregar
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Producto 2 */}
            <div className="col-lg-4 col-md-6 mb-4" data-category="cumpleaños">
              <div className="card product-card h-100">
                <img src="/img/cumpleaños.jpg" className="card-img-top product-img" alt="Galletas de Cumpleaños" />
                <div className="card-body">
                  <h5 className="card-title">Galletas de Cumpleaños</h5>
                  <p className="card-text">Deliciosas galletas temáticas para celebrar tu día especial.</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="price">$20.99</span>
                    <a href="#" className="btn btn-pink btn-sm">
                      <i className="fas fa-shopping-cart"></i> Agregar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
