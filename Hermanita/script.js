// Crear flores animadas
function crearFlor(){
    const flor = document.createElement("div");
    flor.classList.add("flor");
    flor.innerHTML = "🌸";
    flor.style.left = Math.random() * 100 + "vw";
    flor.style.animationDuration = (6 + Math.random() * 4) + "s";
    document.body.appendChild(flor);

    setTimeout(()=>{flor.remove();},10000);
}

setInterval(crearFlor, 600);

function mostrarMensaje(){
    alert("😂 Sí, son chismosas… pero las amo igual 💖🌷");
}

