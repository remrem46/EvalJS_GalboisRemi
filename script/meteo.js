//Le fichier JS pour la partie Météo

//ajout de la div info
const info = document.createElement("div");

//div css style
info.style.height = "300px";
info.style.width = "200px";
info.style.marginTop = "16px";
info.style.marginBottom = "16px";
info.style.border="3px solid grey";
info.style.paddingTop="16px";
info.style.paddingBottom="24px";
info.style.paddingLeft="12px";
info.style.paddingRight="16px";

let cardMeteo = document.querySelector(".cardMeteo");
let bouton = cardMeteo.querySelector("button");
cardMeteo.insertBefore(info, bouton);

function addInfo(texte){
    info.textContent = texte;
}

function button(){
    bouton.classlist.add("button__cardMeteo");
}

bouton.addEventListener("mousedown", () => {
    bouton.style.backgroundColor = "orange";
});

    document.addEventListener("mouseup", () => {
    bouton.style.backgroundColor = "";
});
    

bouton.addEventListener("click", () => {
    fetch("https://prevision-meteo.ch/services/json/toulouse")
    .then(response => response.json())
    .then(data => {
        let tempnow = data.current_condition.tmp;
        let tempmax = data.fcst_day_0.tmax;
        let tempmin = data.fcst_day_0.tmin;
        let current_Condition = data.current_condition.condition;
        addInfo( "La condition actuelle : " + current_Condition +
                " | Température actuelle : " + tempnow + "°C" +
                " | Température maximale : " + tempmax + "°C" +
                " | Température minimale : " + tempmin + "°C."
        );
        button();
    }    
    )});



    