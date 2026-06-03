using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public class Producto
    {
        public int Id { get; set; }

        [Required]
        [StringLength(100)]
        public string Nombre { get; set; } = string.Empty;

        [Range(1, 999999)]
        public decimal Precio { get; set; }

        [Range(0, 9999)]
        public int Stock { get; set; }

        [Required]
        public string Categoria { get; set; } = string.Empty;

        public DateTime FechaRegistro { get; set; }
    }
}