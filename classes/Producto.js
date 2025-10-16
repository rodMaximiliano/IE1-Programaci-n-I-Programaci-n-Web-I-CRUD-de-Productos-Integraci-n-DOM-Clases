
export class Producto {
  constructor(nombre, codigo, precio) {
    this.nombre = nombre;
    this.codigo = codigo;
    this.precio = precio;

    Producto.items.push(this);
  }
  static items = [];

  static eliminar(codigo) {
    Producto.items = Producto.items.filter(p => p.codigo !== codigo);
  }
}