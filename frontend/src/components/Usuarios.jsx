import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";

function Usuarios() {

  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [editando, setEditando] = useState(false);
  const [usuarioId, setUsuarioId] = useState(null);

  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: "",
    correo: "",
    password: "",
    rol: "Empleado"
  });

  const obtenerUsuarios = async () => {

    try {

      const response = await api.get("/Usuario");

      setUsuarios(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  const cargarUsuarios = async () => {
    await obtenerUsuarios();
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const crearUsuario = async (e) => {

    e.preventDefault();

    try {

      await api.post("/Usuario", nuevoUsuario);

      obtenerUsuarios();

      Swal.fire({
        title: "Éxito",
        text: "Usuario guardado correctamente",
        icon: "success"
      });

      setNuevoUsuario({
        nombre: "",
        correo: "",
        password: "",
        rol: "Empleado"
      });

    } catch (error) {

      console.log(error);
    }
  };

  const eliminarUsuario = async (id) => {

    const resultado = await Swal.fire({
      title: "¿Eliminar usuario?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });

    if (!resultado.isConfirmed) return;

    try {

      await api.delete(`/Usuario/${id}`);

      await obtenerUsuarios();

      Swal.fire({
        title: "Eliminado",
        text: "Usuario eliminado correctamente",
        icon: "success"
      });

    } catch (error) {

      console.log(error);

      Swal.fire({
        title: "Error",
        text: "No se pudo eliminar el usuario",
        icon: "error"
      });
    }
  };

  const editarUsuario = (usuario) => {

    setNuevoUsuario({
      nombre: usuario.nombre,
      correo: usuario.correo,
      password: usuario.password || "",
      rol: usuario.rol
    });

    setUsuarioId(usuario.id);

    setEditando(true);
  };

  const actualizarUsuario = async (e) => {

    e.preventDefault();

    try {

      await api.put(
        `/Usuario/${usuarioId}`,
        nuevoUsuario
      );

      obtenerUsuarios();

      Swal.fire({
        title: "Actualizado",
        text: "Usuario actualizado correctamente",
        icon: "success"
      });

      setNuevoUsuario({
        nombre: "",
        correo: "",
        password: "",
        rol: "Empleado"
      });

      setEditando(false);

      setUsuarioId(null);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="container mt-5">

      <h2>Usuarios</h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="🔍 Buscar usuario..."
        value={busqueda}
        onChange={(e) =>
          setBusqueda(e.target.value)
        }
      />

      <form
        onSubmit={
          editando
            ? actualizarUsuario
            : crearUsuario
        }
        className="mb-4"
      >

        <input
          type="text"
          placeholder="Nombre"
          className="form-control mb-2"
          value={nuevoUsuario.nombre}
          onChange={(e) =>
            setNuevoUsuario({
              ...nuevoUsuario,
              nombre: e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Correo"
          className="form-control mb-2"
          value={nuevoUsuario.correo}
          onChange={(e) =>
            setNuevoUsuario({
              ...nuevoUsuario,
              correo: e.target.value
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-2"
          value={nuevoUsuario.password}
          onChange={(e) =>
            setNuevoUsuario({
              ...nuevoUsuario,
              password: e.target.value
            })
          }
        />

        <select
          className="form-control mb-2"
          value={nuevoUsuario.rol}
          onChange={(e) =>
            setNuevoUsuario({
              ...nuevoUsuario,
              rol: e.target.value
            })
          }
        >
          <option>Admin</option>
          <option>Empleado</option>
        </select>

        <button className="btn btn-primary">

          {editando
            ? "Actualizar Usuario"
            : "Guardar Usuario"}

        </button>

      </form>

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Fecha Registro</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {usuarios
            .filter((usuario) =>
              usuario.nombre
                .toLowerCase()
                .includes(busqueda.toLowerCase())
            )
            .map((usuario) => (

            <tr key={usuario.id}>

              <td>{usuario.id}</td>
              <td>{usuario.nombre}</td>
              <td>{usuario.correo}</td>
              <td>{usuario.rol}</td>

              <td>
                {new Date(
                  usuario.fechaRegistro
                ).toLocaleString()}
              </td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() =>
                    editarUsuario(usuario)
                  }
                >
                  Editar
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    eliminarUsuario(usuario.id)
                  }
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

export default Usuarios;