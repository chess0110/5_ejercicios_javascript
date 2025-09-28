const palabra = String(prompt('Escribe una palabra para verificar si empieza por mayuscula: '))

if (palabra != ''){
    if (palabra.charCodeAt(0) >= 65 && palabra.charCodeAt(0) <= 90){
        document.writeln(`<p style="color:darkgreen;font-size: 1.3em;text-align: center;display: block;width: 25%;">${palabra}</p> empieza con mayuscula`)

    }else{
        document.writeln(`<p style="color:darkred;font-size: 1.3em;text-align: center;display: block;width: 25%;">${palabra}</p><br/> No empieza con mayuscula`)
    }
}else{
    document.writeln('Escribe una palabra...')
}