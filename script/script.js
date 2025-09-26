const usersHuman = [{
        type: "humain",
        name: "John Doe",
        email: "j.smith@gmail.com",
        age: 25,
        avatar : './img/john.png',
        icon : './img/john_icon.png',
        latitude : 43.604429,
        longitude : 1.443812
    },
    {
        type: "humain",
        name: "Jane Smith",
        email: "ja.doe@sfr.fr",
        age: 5,
        avatar : './img/jane.png',
        icon : './img/jane_icon.png',
        latitude : 43.60792, 
        longitude : 1.44133
    },
    {
        type: "humain",
        name: "Le Vénérable",
        email: "levy@gmail.com",
        age: 500,
        avatar : './img/venerable.png',
        icon : './img/venerable_icon.png',
        latitude : 43.60053,
        longitude : 1.44590
    }
];

const usersPet = [{
        type: "animal de compagnie",
        espece: "chien",
        name: "Rox",
        age: 7,
        propriétaire: "John Doe",
        avatar : './img/chien.png',
        icon : './img/chien_icon.png',
        latitude : 43.60377,
        longitude : 1.43583
    },
    {
        type: "animal de compagnie",
        espece: "renard",
        name: "Roukie",
        age: 300,
        propriétaire: "Le Vénérable",
        avatar : './img/renard.jpg',
        icon : './img/renard_icon.png',
        latitude : 43.59602,
        longitude : 1.43692
    }
];

const usersXeno = [{
        type: "Xeno",
        espece: "Krogan",
        name: "Wrex",
        menace: "Rouge",
        age: 45,
        avatar : './img/wrex.png',
        icon : './img/wrex_icon.png',
        latitude : 43.59555,
        longitude : 1.45257
    },
    {
        type: "Xeno",
        espece: "Turien",
        name: "Garrus",
        menace: "Vert",
        age: 35,
        avatar : './img/garrus.png',
        icon : './img/garrus_icon.png',
        latitude : 43.61108,
        longitude : 1.45539
    },
    {
        type: "Xeno",
        espece: "Asari",
        name: "Liara",
        menace: "ULTRA Rouge",
        age: 25,
        avatar : './img/liara.png',
        icon : './img/liara_icon.png',
        latitude : 43.61183,
        longitude :  1.43222
    }
];
// tableau vide pour stocker les 3 tableaux
const tabData=[];
tabData.push(usersHuman,usersPet,usersXeno);
console.log(tabData);

// function card Human 
function cardHuman(object){
const article= document.createElement("article");
const h2 = document.createElement("h2");
const img = document.createElement("img");
const p = document.createElement("p");

h2.textContent = object.name;
img.src = object.avatar;
p.textContent = "Age : " + object.age + " ans"  + "Email : " + object.email;
article.appendChild(h2);
article.appendChild(img);
article.appendChild(p);
article.classList.add("card");
return article;
}

// function card Pet

function cardPet(object1){
const article= document.createElement("article");
const h2 = document.createElement("h2");
const img = document.createElement("img");
const p = document.createElement("p");

h2.textContent = object1.name;
img.src = object1.avatar;
p.textContent = "Age : " + object1.age + " ans"  + "Propriétaire : " + object1.propriétaire; + "Espèce : " + object1.espece;
article.appendChild(h2);
article.appendChild(img);
article.appendChild(p);
article.classList.add("card");
return article;
}

// function card Xeno           

function cardPet(object3){
const article= document.createElement("article");
const h2 = document.createElement("h2");
const img = document.createElement("img");
const p = document.createElement("p");

h2.textContent = object3.name;
img.src = object3.avatar;
p.textContent = "Age : " + object3.age + " ans"  + "Menace " + object3.niveaudemenance; + "Espèce : " + object3.espece;
article.appendChild(h2);
article.appendChild(img);
article.appendChild(p);
article.classList.add("card");
return article;
}

function profil([object]){
    const cardList=[];

        if(object.type === "humain"){
            cardList.push(cardHuman(object));
        }
        else if(object.type === "animal de compagnie"){
            cardList.push(cardPet(object));
        }
        else if(object.type === "Xeno"){
            cardList.push(cardXeno(object));
        }
        
        return cardList;
    }




    //LEAFLET
// mise en place de la carte
    const map = L.map('map').setView([43.604429, 1.443812], 14);

//ajout des tuiles OpenStreetMap

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

//ajout des markers
function markerProfil(profil) {
    const ICON = L.icon({
        iconUrl: profil.icon, 
        iconSize: [50, 83],
        iconAnchor: [25, 83]
    });



    L.marker([profil.lat, profil.lng], {icon:ICON}).addTo(map);
}

        markerProfil({
            lat: 43.604429,
            lng: 1.443812,
            icon: "./img/john_icon.png"
        }); 
         
        markerProfil({
            lat: 43.60792,
            lng: 1.44133,
            icon: "./img/jane_icon.png"
        }); 

        markerProfil({
            lat: 43.60053,
            lng: 1.44590,
            icon: "./img/venerable_icon.png"
        });         
        markerProfil({
            lat: 43.60377,
            lng: 1.43583,       
            icon: "./img/chien_icon.png"
        }); 
        markerProfil({  
            lat: 43.59602,
            lng: 1.43692,
            icon: "./img/renard_icon.png"           
        });
        markerProfil({              
            lat: 43.59555,  
            lng: 1.45257,
            icon: "./img/wrex_icon.png"
        }); 
        markerProfil({                              
            lat: 43.61108,  
            lng: 1.45539,
            icon: "./img/garrus_icon.png"
        }); 
        markerProfil({  
            lat: 43.61183,
            lng: 1.43222,
            icon: "./img/liara_icon.png"           
        });
