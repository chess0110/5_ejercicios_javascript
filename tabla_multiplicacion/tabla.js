
const numero = prompt('Escribe un numero para ver su tabla de multiplicar hasta el 50: ')

const multiplicar = (idmTable) => {
    return (
        `<tr>
            <td>${numero} X ${idmTable} =</td> 
            <td>${numero*idmTable}</td>
        </tr>
        `
    )
}

if (!isNaN(parseInt(numero))){
    document.writeln(`<table>`)
    for (let idm=0; idm <= 50; idm++){
        document.writeln(multiplicar(idm))
    }
    document.writeln(`</table>`)

}else{
    document.writeln('<h2 style="color:darkred;">Escribe un numero valido</h2>')
}
