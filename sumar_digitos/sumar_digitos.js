
const numero = prompt('Escribe un numero para ver la suma de sus digitos: ')

document.writeln('<div style="display: flex;flex-direction: column;align-items: center;">')
if (!isNaN(parseInt(numero)) && numero.length > 1){
    let numerosProcess = numero.split('')
    let sumaNumeros = 0
    for (let idNum = 0; idNum < numerosProcess.length; idNum++) {
        const element = numerosProcess[idNum];
        document.writeln(`<p display: block;>${sumaNumeros} + ${element} = ${sumaNumeros + parseInt(element)}</p>`)
        sumaNumeros = sumaNumeros + parseInt(element)
    }
    document.writeln(`<h2 style="color:darkgreen;display: block;">${sumaNumeros}</h2>`)
}else{
    document.writeln('<h2 style="color:darkred;display: block;">Escribe varios numeros para sumarlos</h2>')
}
document.writeln('</div>')
