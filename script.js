function abrirCarta(elemento){
    elemento.classList.toggle("abierto");
}

function sorpresa(){
    document.getElementById("popup").style.display="flex";
}

function cerrarPopup(){
    document.getElementById("popup").style.display="none";
}

/* corazones */

setInterval(()=>{

    let h=document.createElement("div");

    h.className="heart";
    h.innerHTML="❤️";

    h.style.left=Math.random()*100+"%";

    h.animate([
        {transform:"translateY(0px)"},
        {transform:"translateY(-120vh)"}
    ],{
        duration:8000
    });

    document.body.appendChild(h);

    setTimeout(()=>{
        h.remove();
    },8000);

},700);

/* estrellas */

for(let i=0;i<40;i++){

    let s=document.createElement("div");

    s.className="star";

    s.style.left=Math.random()*100+"%";
    s.style.top=Math.random()*100+"%";

    document.body.appendChild(s);
}
