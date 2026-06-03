import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";

function Productos() {

  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    precio: "",
    stock: "",
    categoria: "",
  });

  const obtenerProductos = async () => {
    try {

      const response = await api.get("/Producto");

      setProductos(response.data);

    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {

    const cargarProductos = async () => {
      await obtenerProductos();
    };

    cargarProductos();

  }, []);

  const crearProducto = async (e) => {
  e.preventDefault();

    if (
    !nuevoProducto.nombre ||
    !nuevoProducto.precio ||
    !nuevoProducto.stock ||
    !nuevoProducto.categoria
  ) {
    alert("Todos los campos son obligatorios");
    return;
  }

  if (Number(nuevoProducto.precio) <= 0) {
  alert("El precio debe ser mayor a 0");
  return;
  }

  if (Number(nuevoProducto.stock) < 0) {
  alert("El stock no puede ser negativo");
  return;
  }

  try {
    await api.post("/Producto", {
      nombre: nuevoProducto.nombre,
      precio: Number(nuevoProducto.precio),
      stock: Number(nuevoProducto.stock),
      categoria: nuevoProducto.categoria,
      fechaRegistro: new Date(),
    });

    obtenerProductos();

    Swal.fire({
      title: "Éxito",
      text: "Producto guardado correctamente",
      icon: "success"
    });

    setNuevoProducto({
      nombre: "",
      precio: "",
      stock: "",
      categoria: "",
    });

  } catch (error) {
    console.log(error);
  }
    };

  const eliminarProducto = async (id) => {

    const resultado = await Swal.fire({
      title: "¿Eliminar producto?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) return;

    try {

      await api.delete(`/Producto/${id}`);

      await obtenerProductos();

      Swal.fire({
        title: "Eliminado",
        text: "Producto eliminado correctamente",
        icon: "success"
      });

    } catch (error) {

      console.log(error);

      Swal.fire({
        title: "Error",
        text: "No se pudo eliminar el producto",
        icon: "error"
      });
    }
  };

  const editarProducto = async (producto) => {
      try {

        await api.put(`/Producto/${producto.id}`, producto);

        setEditandoId(null);

        obtenerProductos();

      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div className="container mt-4">
      <h2>Lista de Productos</h2>

    <input
      type="text"
      className="form-control mb-3"
      placeholder="🔍 Buscar producto..."
      value={busqueda}
      onChange={(e) => setBusqueda(e.target.value)}
    />

        <form onSubmit={crearProducto} className="mb-4">

    <input
        type="text"
        placeholder="Nombre"
        className="form-control mb-2"
        value={nuevoProducto.nombre}
        onChange={(e) =>
        setNuevoProducto({
            ...nuevoProducto,
            nombre: e.target.value,
        })
        }
    />

    <input
        type="number"
        placeholder="Precio"
        className="form-control mb-2"
        value={nuevoProducto.precio}
        onChange={(e) =>
        setNuevoProducto({
            ...nuevoProducto,
            precio: e.target.value,
        })
        }
    />

    <input
        type="number"
        placeholder="Stock"
        className="form-control mb-2"
        value={nuevoProducto.stock}
        onChange={(e) =>
        setNuevoProducto({
            ...nuevoProducto,
            stock: e.target.value,
        })
        }
    />

    <input
        type="text"
        placeholder="Categoría"
        className="form-control mb-2"
        value={nuevoProducto.categoria}
        onChange={(e) =>
        setNuevoProducto({
            ...nuevoProducto,
            categoria: e.target.value,
        })
        }
    />

    <button className="btn btn-primary">
        Guardar Producto
    </button>

    </form>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
        {productos
          .filter((producto) =>
            producto.nombre
              .toLowerCase()
              .includes(busqueda.toLowerCase())
          )
          .map((producto) => (

          <tr key={producto.id}>

            <td>{producto.id}</td>

            <td>
              {editandoId === producto.id ? (
                <input
                  value={producto.nombre}
                  onChange={(e) => {
                    setProductos(
                      productos.map((p) =>
                        p.id === producto.id
                          ? { ...p, nombre: e.target.value }
                          : p
                      )
                    );
                  }}
                />
              ) : (
                producto.nombre
              )}
            </td>

            <td>
              {editandoId === producto.id ? (
                <input
                  type="number"
                  value={producto.precio}
                  onChange={(e) => {
                    setProductos(
                      productos.map((p) =>
                        p.id === producto.id
                          ? { ...p, precio: Number(e.target.value) }
                          : p
                      )
                    );
                  }}
                />
              ) : (
                `$${producto.precio}`
              )}
            </td>

            <td>
              {editandoId === producto.id ? (
                <input
                  type="number"
                  value={producto.stock}
                  onChange={(e) => {
                    setProductos(
                      productos.map((p) =>
                        p.id === producto.id
                          ? { ...p, stock: Number(e.target.value) }
                          : p
                      )
                    );
                  }}
                />
              ) : (
                producto.stock
              )}
            </td>

            <td>
              {editandoId === producto.id ? (
                <input
                  value={producto.categoria}
                  onChange={(e) => {
                    setProductos(
                      productos.map((p) =>
                        p.id === producto.id
                          ? { ...p, categoria: e.target.value }
                          : p
                      )
                    );
                  }}
                />
              ) : (
                producto.categoria
              )}
            </td>

            <td>

              {editandoId === producto.id ? (
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => editarProducto(producto)}
                >
                  Guardar
                </button>
              ) : (
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => setEditandoId(producto.id)}
                >
                  Editar
                </button>
              )}

              <button
                className="btn btn-danger btn-sm"
                onClick={() => eliminarProducto(producto.id)}
              >
                Eliminar
              </button>

            </td>

          </tr>
        ))}
      </tbody>
      </table>
    </div>
  );
  
}

export default Productos;