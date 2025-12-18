const myMap = L.map("map").setView([24.8600, 67.0100], 13);
const tileURL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const tileLayer = L.tileLayer(tileURL, { attribution });
tileLayer.addTo(myMap);


if (navigator) {
    navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        L.marker([latitude, longitude]).addTo(myMap)
    })
}

function generateList() {
    const ul = document.querySelector(".list");
    storeList.forEach((shop) => {
        const li = document.createElement("li");
        const div = document.createElement("div");
        const a = document.createElement("a");
        const p = document.createElement("p");

        div.classList.add("shop-item");
        a.innerText = shop.properties.name;
        a.href = "#";
        a.addEventListener("click", () => {
            flyToStore(shop)
        })
        p.innerText = shop.properties.address;

        div.appendChild(a);
        div.appendChild(p);
        li.appendChild(div);
        ul.appendChild(li)
    })

}

function PopupContent(shop) {
    return `
    <div>
    <h4>${shop.properties.name}</h4>
    <p>${shop.properties.address}</p>
    <div class="phone-number"> 
    <a href="tel:${shop.properties.phone}">${shop.properties.phone}</a>
        </div>
    </div>
    `;
}

function onEachFeature(feature, layer) {
  
    layer.bindPopup(PopupContent(feature), { closeButton: false, offset: L.point(0, -8) });
}

let myIcon = L.icon({
    iconUrl: "marker.png",
    iconSize: [30, 40]
})

const shopsLayer = L.geoJSON(storeList, {
    onEachFeature: onEachFeature,
    pointToLayer: function (feature, latlng) {
        return L.marker(latlng, { icon: myIcon });
    }
})

function flyToStore(store) {
    myMap.flyTo([store.geometry.coordinates[1], store.geometry.coordinates[0]], 18, {
        duration: 3
    })
    setTimeout(() => {
        L.popup({ closeButton: false, offset: L.point(0, -8) })
            .setLatLng([store.geometry.coordinates[1], store.geometry.coordinates[0]])
            .setContent(PopupContent(store))
            .openOn(myMap)
    }, 2500);

}


shopsLayer.addTo(myMap);

generateList();