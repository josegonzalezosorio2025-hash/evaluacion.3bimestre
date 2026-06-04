let boton3=document.getElementById("boton3")
let volver=document.getElementById("volver")
let p=document.getElementById("p")
let contar=0

boton3.addEventListener("click", tarea)
function tarea(){

    contador++

    p.textContent=(contar)

}

volver.addEventListener("click", funcion)
function funcion(){

    window.location.href="/index.html"
}