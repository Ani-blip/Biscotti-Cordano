export default function Carrito() {
  return (
    <div className="container mt-5">
      <h5>Resumen de compra:</h5>
      <div className="cart-total">Total: $90.00</div>
      <button className="btn btn-pink" id="checkout-btn">Finalizar compra</button>

      <footer className="bg-warning text-dark py-5 mt-5">
        <div className="row">
          <div className="col-md-3 mb-3 text-center">
            <img src="/img/login.png" alt="Logo" style={{ width: '20%' }} />
          </div>

          <div className="col-md-3 mb-3">
            <h5>Mi cuenta</h5>
            <ul className="list-unstyled">
              <li><a href="/productos" className="text-dark text-decoration-none">Pedir</a></li>
              <li><a href="/mi-cuenta" className="text-dark text-decoration-none">Iniciar sesión</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-3">
            <h5>Condiciones</h5>
            <ul className="list-unstyled">
              <li><a href="/despacho" className="text-dark text-decoration-none">Despeacho</a></li>
              <li><a href="/terminos" className="text-dark text-decoration-none">Términos y condiciones</a></li>
              <li><a href="/privacidad" className="text-dark text-decoration-none">Política de privacidad</a></li>
            </ul>
          </div>

          <div className="col-md-3 mb-3">
            <h5>Redes sociales</h5>
            <ul className="list-unstyled">
              <li>
                <a href="https://www.instagram.com/missoutfit.com.ar/" className="text-dark text-decoration-none" target="_blank" rel="noreferrer">
                  <i className="fa fa-instagram fa-fw"></i> Instagram
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/" className="text-dark text-decoration-none" target="_blank" rel="noreferrer">
                  <i className="fa fa-facebook fa-fw"></i> Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-4">
          <p className="mb-0">Todos los derechos reservados - Biscotti Cordano</p>
        </div>
      </footer>
    </div>
  );
}
