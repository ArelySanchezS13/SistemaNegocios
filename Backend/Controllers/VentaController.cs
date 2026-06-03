using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Backend.DTOs;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class VentaController : ControllerBase
    {
        private readonly AppDbContext _context;

        public VentaController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Venta>>> GetVentas()
        {
            return await _context.Ventas
                .Include(v => v.Producto)
                .ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Venta>> PostVenta(VentaRequest request)
        {
            var producto = await _context.Productos.FindAsync(request.ProductoId);

            if (producto == null)
            {
                return NotFound("Producto no encontrado");
            }

            if (producto.Stock < request.Cantidad)
            {
                return BadRequest("Stock insuficiente");
            }

            producto.Stock -= request.Cantidad;

            var venta = new Venta
            {
                ProductoId = request.ProductoId,
                Cantidad = request.Cantidad,
                Total = producto.Precio * request.Cantidad,
                Fecha = DateTime.Now
            };

            _context.Ventas.Add(venta);

            await _context.SaveChangesAsync();

            return Ok(venta);
        }

    }
}