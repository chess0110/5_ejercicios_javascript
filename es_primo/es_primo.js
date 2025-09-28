

const numero = prompt('Escribe un numero para verificar si es primo: ')



if (!isNaN(parseInt(numero))){
    if(numero % 2 == 0){
        document.writeln('<h2 style="color:darkred;">No es primo</h2>')
    }else{
        document.writeln('<h2 style="color:darkgreen;">Es primo</h2>')
    }
}else{
    document.writeln('<h2 style="color:darkred;">Escribe un numero entero valido</h2>')
}