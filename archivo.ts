interface Producto {
  nombre: string
  precio: number
  categoria: string
}

const productos: Producto[] = [
  { nombre: 'Laptop', precio: 1500, categoria: 'Electrónica' },
  { nombre: 'Cafetera', precio: 80, categoria: 'Hogar' },
  { nombre: 'Libro', precio: 20, categoria: 'Educación' }
]

console.log(productos)