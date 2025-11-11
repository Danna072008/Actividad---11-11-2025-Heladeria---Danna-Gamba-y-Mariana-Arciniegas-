// Variables y objetos básicos de la heladería

// Objeto helado
let helado = {
  nombre: "",
  tipo: "",
  sabores: []
};

// Objeto topping
let topping = {
  tipo: [],
  nombre: "",
  cantidad: ""
};

// Objeto malteada
let malteada = {
  nombre: "",
  tamaño: "",
  sabor: "",
  precio: 0
};

// Función para pedir datos (estructura base)
function pedirDatos() {
  helado.nombre = prompt("Ingrese el nombre del helado:");
  helado.tipo = prompt("Ingrese el tipo de helado (crema o agua):");
  helado.sabores.push(prompt("Ingrese los sabores del helado :"));
  helado.precio = Number(prompt("Ingrese el precio del helado:"));


  topping.tipo.push(prompt("Ingrese el tipo de topping :"));
  topping.nombre = prompt("Ingrese el nombre del topping:");
  topping.cantidad = prompt("Ingrese la cantidad del topping:");
  topping.precio = Number(prompt("Ingrese el precio del topping:"));


  malteada.nombre = prompt("Ingrese el nombre de la malteada:");
  malteada.tamaño = prompt("Ingrese el tamaño (pequeña, mediana, grande):");
  malteada.sabor = prompt("Ingrese el sabor principal de la malteada:");
  malteada.precio = Number(prompt("Ingrese el precio de la malteada:"));


// Imprimir todos los datos ingresados
  console.log("Datos ingresados:");
  console.log("Helado - Nombre:", helado.nombre);
  console.log("Helado - Tipo:", helado.tipo);
  console.log("Helado - Sabores:", helado.sabores.join(", "));
  console.log("Helado - Precio:", helado.precio)
  console.log("Topping - Tipo:", topping.tipo.join(", "));
  console.log("Topping - Nombre:", topping.nombre);
  console.log("Topping - Cantidad:", topping.cantidad);
  console.log("Topping - Precio:", topping.precio)
  console.log("Malteada - Nombre:", malteada.nombre);
  console.log("Malteada - Tamaño:", malteada.tamaño);
  console.log("Malteada - Sabor:", malteada.sabor);
  console.log("Malteada - Precio:", malteada.precio);
}

pedirDatos()
