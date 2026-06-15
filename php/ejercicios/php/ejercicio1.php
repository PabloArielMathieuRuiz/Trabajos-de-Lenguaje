<?php

$nombre = "Pablo";
$edad = 19;
$ciclo = "DAW";
$nota = "7";


echo "Tu nombre es " . $nombre . " tienes " . $edad . " años. Estudias " . $ciclo . " y vas a sacar un " . $nota;




$precio = 49.99;
$iva = 0.21;

$total = $precio + ($precio * $iva); 
echo "Total es de $total €";    

$string = "Hola";
$int = 10;
$float = 3.14;
$bool = true;
$null = null;

echo var_dump($string);
echo var_dump($int);
echo var_dump($float);
echo var_dump($bool);
echo var_dump($null);




$asignaturas = ["Sistemas informaticos", "Ingles", "Base de tatos", "Programacion", "LDM",];




foreach ($asignaturas as $a){

    echo "<li>$a</li>";

}






?>