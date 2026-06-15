<?php

// Declaración de funciones (Otra vez)

function calcularPrecioTotal($precioUnitario, $cantidad) {
  $precioTotal = $precioUnitario * $cantidad;
  if ($cantidad >= 10) {
    $precioTotal = aplicarDescuento($precioTotal);
  }
  return $precioTotal;
}

function aplicarDescuento($precio) {
  return $precio * 0.9;
}

// Ejemplo de uso de las variables
$precioUnitario = 25;
$cantidad = 15;

// Llamada a la función "calcularPrecioTotal" y almacenamiento del resultado en una variable
$precioTotal = calcularPrecioTotal($precioUnitario, $cantidad);

// Muestra el resultado por pantalla
echo "El precio total es: " . $precioTotal . "€";


?>