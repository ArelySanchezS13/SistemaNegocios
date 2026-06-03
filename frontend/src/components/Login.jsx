import { useState } from "react";
import axios from "axios";

function Login({ setToken }) {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5137/api/Auth/login",
        {
          correo,
          password,
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      setToken(response.data.token);

    } catch (error) {

      console.log(error);

      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="container mt-5">

      <h2>Iniciar Sesión</h2>

      <form onSubmit={iniciarSesion}>

        <input
          type="email"
          placeholder="Correo"
          className="form-control mb-2"
          value={correo}
          onChange={(e) =>
            setCorreo(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-2"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button className="btn btn-primary">
          Entrar
        </button>

      </form>
    </div>
  );
}

export default Login;