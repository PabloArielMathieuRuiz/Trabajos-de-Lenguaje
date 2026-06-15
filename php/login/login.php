<?php

$nombre = htmlspecialchars(trim($_POST["nombre"]));
$edad = intval($_POST["edad"]);
$ciclo = htmlspecialchars(trim($_POST["ciclo"]));

if ($nombre["REQUEST_METHOD" === "POST"]){

    echo "Hola, $nombre. Tienes $edad y estas estudiando $ciclo";

    

}else {


    header("Location: login.html");
}


switch($ciclo){

    case "daw": echo "Desarrollo Web"; break;
    case "dam": echo "App Multiplataformas"; break;
     

}















?>