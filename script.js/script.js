var velemenyek = [];
const sikeresModal = new bootstrap.Modal('.sikeresModal', {

})
const uresinputModal = new bootstrap.Modal('.uresinputModal',{
    
})
document.querySelector(".kuldes").addEventListener("click", () => {
    var nev = document.querySelector(".nev");
    var szoveg = document.querySelector(".szoveg");

    if (nev.value == "" || szoveg.value == "") {
        uresinputModal.show();
    } else {
        var velemeny = new Velemeny(nev.value, szoveg.value);
        velemenyMentes(velemeny);

        nev.value = szoveg.value = "";
    }
});

async function velemenyMentes(velemeny) {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f0e7f0b3731639179/velemenyek", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "nev": velemeny.getNev(),
                "velemeny": velemeny.getSzoveg()
            })
        });
        var data = await response.json();

        if (data["message"] == "Data created") {
            sikeresModal.show();
            velemenyekLekerese();
        } else{
            alert(JSON.stringify(data));
        }
    } catch (error) {
        alert(error);
    }
}

async function velemenyekLekerese() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f0e7f0b3731639179/velemenyek");
        var data = await response.json();

        velemenyek = [];
        if (Array.isArray(data)) { 
            for (let i = 0; i < data.length; i++) {
                velemenyek.push(new Velemeny(data[i].nev, data[i].velemeny));
            }
        }

        kiir();
    } catch (error) {
        alert(error);
    }
}

function kiir() {
    if (velemenyek.length > 0) {
        document.querySelector(".ures").classList.add("d-none");
    } else {
        document.querySelector(".ures").classList.remove("d-none");
    }

    var tarolo = document.querySelector(".velemenyek");
    tarolo.innerHTML = "";

    for (let i = 0; i < velemenyek.length; i++) {
        tarolo.innerHTML += `
            <div class="card velemenykartya">
                <div class="card-body">
                    <h5 class="card-title">${velemenyek[i].getNev()}</h5>
                    <p class="card-text">${velemenyek[i].getSzoveg()}</p>
                </div>
            </div>`;
    }
}

velemenyekLekerese(); 


var szo, ejtes, szinonima, ellentet, szofaj;

async function getSzotar(){
    try{
        var response = await  fetch("https://api.dictionaryapi.dev/api/v2/entries/en/hello");
        var data = await response.json();
        szo = data[0].word;
        ejtes = data[0].phonetics[1].text;
        szinonima = data[0].meanings[0].synonyms[0];
        ellentet = data[0].meanings[0].antonyms[0];
        szofaj = data[0].meanings[0].partOfSpeech[0];
        if(ellentet == null){
            alert("nincs")
        }else{
            alert(ellentet)
        }
        
        
        
    }catch(error){
        alert(error);
    }
}


getSzotar();
