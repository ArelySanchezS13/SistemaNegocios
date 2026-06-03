import { useEffect, useState } from "react";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Ventas() {

  const [productos, setProductos] = useState([]);
  const [ventas, setVentas] = useState([]);
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");

  const [nuevaVenta, setNuevaVenta] = useState({
    productoId: "",
    cantidad: "",
  });

  const obtenerProductos = async () => {
    try {

      const response = await api.get("/Producto");

      setProductos(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const obtenerVentas = async () => {
    try {

      const response = await api.get("/Venta");

      console.log("VENTAS:");
      console.log(response.data[0]);

      setVentas(response.data);

    } catch (error) {
      console.log(error);
    }
  };

    useEffect(() => {

    const cargarDatos = async () => {

        await obtenerProductos();
        await obtenerVentas();

    };

    cargarDatos();

    }, []);

  const crearVenta = async (e) => {

    e.preventDefault();

    try {

      await api.post("/Venta", {
        productoId: Number(nuevaVenta.productoId),
        cantidad: Number(nuevaVenta.cantidad),
      });

      obtenerVentas();
      obtenerProductos();

      setNuevaVenta({
        productoId: "",
        cantidad: "",
      });

    } catch (error) {
      console.log(error);
      alert("Error al registrar venta");
    }
  };

  const ventasFiltradas = ventas.filter((venta) => {

    if (!fechaInicio && !fechaFin)
      return true;

    const fechaVenta =
      new Date(venta.fecha);

    const inicio =
      fechaInicio
        ? new Date(fechaInicio)
        : null;

    const fin =
      fechaFin
        ? new Date(fechaFin)
        : null;

    if (
      inicio &&
      fechaVenta < inicio
    )
      return false;

    if (
      fin &&
      fechaVenta >
        new Date(
          fin.setHours(
            23,
            59,
            59
          )
        )
    )
      return false;

    return true;

  });

  const generarPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
      "Reporte de Ventas",
      14,
      20
    );

    autoTable(doc, {
      startY: 30,

      head: [[
        "ID",
        "Producto",
        "Cantidad",
        "Total",
        "Fecha"
      ]],

      body: ventasFiltradas.map((venta) => [

        venta.id,

        venta.producto?.nombre,

        venta.cantidad,

        `$${venta.total}`,

        new Date(
          venta.fecha
        ).toLocaleString()

      ])
    });

    doc.save("ReporteVentas.pdf");
  };

  return (
    <div className="container mt-5">

      <h2>Ventas</h2>

      <div className="row mb-3">

        <div className="col-md-3">

          <label>Desde</label>

          <input
            type="date"
            className="form-control"
            value={fechaInicio}
            onChange={(e) =>
              setFechaInicio(e.target.value)
            }
          />

        </div>

        <div className="col-md-3">

          <label>Hasta</label>

          <input
            type="date"
            className="form-control"
            value={fechaFin}
            onChange={(e) =>
              setFechaFin(e.target.value)
            }
          />

        </div>

      </div>

      <button
        className="btn btn-danger mb-3"
        onClick={generarPDF}
      >
        📄 Descargar PDF
      </button>

      <form onSubmit={crearVenta} className="mb-4">

        <select
          className="form-control mb-2"
          value={nuevaVenta.productoId}
          onChange={(e) =>
            setNuevaVenta({
              ...nuevaVenta,
              productoId: e.target.value,
            })
          }
        >

          <option value="">Seleccione producto</option>

          {productos.map((producto) => (
            <option key={producto.id} value={producto.id}>
              {producto.nombre}
            </option>
          ))}

        </select>

        <input
          type="number"
          placeholder="Cantidad"
          className="form-control mb-2"
          value={nuevaVenta.cantidad}
          onChange={(e) =>
            setNuevaVenta({
              ...nuevaVenta,
              cantidad: e.target.value,
            })
          }
        />

        <button className="btn btn-success">
          Registrar Venta
        </button>

      </form>

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Total</th>
            <th>Fecha</th>
          </tr>
        </thead>

        <tbody>

          {ventas
            .filter((venta) => {

              if (!fechaInicio && !fechaFin)
                return true;

              const fechaVenta =
                new Date(venta.fecha);

              const inicio =
                fechaInicio
                  ? new Date(fechaInicio)
                  : null;

              const fin =
                fechaFin
                  ? new Date(fechaFin)
                  : null;

              if (
                inicio &&
                fechaVenta < inicio
              )
                return false;

              if (
                fin &&
                fechaVenta >
                  new Date(
                    fin.setHours(
                      23,
                      59,
                      59
                    )
                  )
              )
                return false;

              return true;
            })
            .map((venta) => (
            <tr key={venta.id}>

              <td>{venta.id}</td>
              <td>{venta.producto?.nombre || "Sin nombre"}</td>
              <td>{venta.cantidad}</td>
              <td>${venta.total}</td>
              <td>
                {new Date(venta.fecha).toLocaleString()}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Ventas;