const palabra = String(prompt('Escribe una palabra para verificar si es palindromo: '))


if(palabra.split('').reverse().join('') === palabra){
    document.writeln('<h2 style="color: darkgreen;">Es palindromo</h2>')
    
}else{
    document.writeln('<h2 style="color: darkred;">No es palindromo</h2>')
}




