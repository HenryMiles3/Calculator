const geoButton = document.getElementById('geoButton');
const geoCounter = document.getElementById('geoCounter');
var clicks = 0

geoButton.addEventListener('click', function(){
    console.log("Clicks: ",clicks+1);
    clicks += 1
    geoCounter.textContent = "Geos: "+clicks
});