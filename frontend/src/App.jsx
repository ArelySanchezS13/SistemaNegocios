import { useEffect, useState } from "react";
import api from "./services/api";

import Login from "./components/Login";
import Productos from "./components/Productos";
import Ventas from "./components/Ventas";
import Usuarios from "./components/Usuarios";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [productos, setProductos] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [seccion, setSeccion] = useState("dashboard");

  const cargarDashboard = async () => {
    try {
      const productosResponse =
        await api.get("/Producto");

      const ventasResponse =
        await api.get("/Venta");

      const usuariosResponse =
        await api.get("/Usuario");

      setProductos(productosResponse.data);
      setVentas(ventasResponse.data);
      setUsuarios(usuariosResponse.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    const iniciarDashboard = async () => {
      await cargarDashboard();
    };

    iniciarDashboard();

  }, []);

  const totalVentas = ventas.reduce(
    (total, venta) => total + venta.total,
    0
  );


  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <div className="d-flex">

      <div
        className="bg-dark text-white p-3"
        style={{
          width: "250px",
          minHeight: "100vh"
        }}
      >


          <h4 className="mt-2">
            Sistema Negocios
          </h4>

        <hr />

        <button
          className="btn btn-dark w-100 mb-2"
          onClick={() => setSeccion("dashboard")}
        >
          📊 Dashboard
        </button>

        <button
          className="btn btn-dark w-100 mb-2"
          onClick={() => setSeccion("productos")}
        >
          📦 Productos
        </button>

        <button
          className="btn btn-dark w-100 mb-2"
          onClick={() => setSeccion("ventas")}
        >
          💰 Ventas
        </button>

        <button
          className="btn btn-dark w-100 mb-2"
          onClick={() => setSeccion("usuarios")}
        >
          👥 Usuarios
        </button>

        <button
          className="btn btn-danger w-100 mt-4"
          onClick={cerrarSesion}
        >
          Cerrar Sesión
        </button>

      </div>

      <div className="container-fluid p-4">

        {seccion === "dashboard" && (

          <div className="row">

            <div className="col-md-3 mb-3">
              <div className="card bg-primary text-white">
                <div className="card-body">
                  <h5>📦 Total Productos</h5>
                  <h2>{productos.length}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card bg-success text-white">
                <div className="card-body">
                  <h5>💰 Total Ventas</h5>
                  <h2>{ventas.length}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card bg-info text-white">
                <div className="card-body">
                  <h5>👥 Total Usuarios</h5>
                  <h2>{usuarios.length}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-3">
              <div className="card bg-warning">
                <div className="card-body">
                  <h5>📈 Dinero Vendido</h5>
                  <h2>${totalVentas}</h2>
                </div>
              </div>
            </div>

          </div>

        )}

        {seccion === "productos" && (
          <Productos />
        )}

        {seccion === "ventas" && (
          <Ventas />
        )}

        {seccion === "usuarios" && (
          <Usuarios />
        )}

      </div>

    </div>
);
}

export default App;