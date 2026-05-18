function Fonction(){ 
    document.getElementById("button-find").style.fontSize="20px"; 
    document.getElementById("button-find").style.color="green"; 
    document.getElementById("button-find").style.backgroundColor="light blue"; 
    document.getElementById("button-find").innerHTML="Adresse : 17 BD Flandres Dunkerques 56100 Lorient"; 
}

function click(){
 document.getElementById("button-click").textContent = 
    new Date().toLocaleString("fr-FR"),
        { 
        weekday: "long", 
        year: "numeric", 
        month: "long", 
        day: "numeric", 
        hour: "2-digit", 
        minute: "2-digit", 
        second: "2-digit"};
}