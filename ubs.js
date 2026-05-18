document.addEventListener("DOMContentLoaded", () => { 

    const descriptions = { 
        "droit.jpg": "test", 
        "ensibs_lorient.jpg" : "test1",
        "iut vannes.jpg" : "test3",
        "lettres.jpg" : "test4",
        "pontivy.jpg" : "test5",
        "sciences.jpg" : "test6",
        "iae.jpeg": "TEST" };
         const zone = 
document.getElementById("description-text"); 
document.addEventListener("click", (e) => { const nom = e.target.getAttribute("src"); zone.textContent = descriptions[nom] 
    || "Aucune description disponible."; }); 
});