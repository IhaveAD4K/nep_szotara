var szo, ejtes, magyarSzo, szoMentes;
var szofajTomb = [];
var szinonimaTomb = [];
var ellentetekTomb = [];
var peldaTomb = [];

document.querySelector(".keresoGomg").addEventListener("click", () => {
    getSzotar();
})


async function getSzotar() {
    var keresettSzo = document.querySelector(".keresoSzo").value;
    keresettSzo.toLowerCase();
    try {

        document.querySelector(".nincsTalalat").innerHTML = "";
        document.querySelector(".keresoSzo").value = "";
        var response = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + keresettSzo);
        var data = await response.json();
        szo = data[0].word;
        szofajTomb = [];
        szinonimaTomb = [];
        ellentetekTomb = [];
        peldaTomb = [];


        for (let index = 0; index < data[0].phonetics.length; index++) {
            var e = data[0].phonetics[index].text;
            if (ejtes != undefined) {
                ejtes = e;
            } else {
                ejtes = "";
            }
        }

        for (let index = 0; index < data[0].meanings.length; index++) {
            szofajok = data[0].meanings[index].partOfSpeech;
            szofajTomb.push(szofajok);
        }
        for (let index = 0; index < data[0].meanings.length; index++) {
            var szinonimak = data[0].meanings[index].synonyms;
            for (let i = 0; i < szinonimak.length; i++) {
                if (!szinonimaTomb.includes(szinonimak[i])) {
                    szinonimaTomb.push(szinonimak[i]);
                }

            }
        }
        for (let index = 0; index < data[0].meanings.length; index++) {
            var ellentetek = data[0].meanings[index].antonyms;
            for (let i = 0; i < ellentetek.length; i++) {
                if (!ellentetekTomb.includes(ellentetek[i])) {
                    ellentetekTomb.push(ellentetek[i]);
                }

            }
        }
        for (let index = 0; index < data[0].meanings.length; index++) {
            var defenicio = data[0].meanings[index].definitions;
            for (let i = 0; i < defenicio.length; i++) {
                var peldak = defenicio[i].example;

                if (peldak && !peldaTomb.includes(peldak)) {
                    peldaTomb.push(peldak);
                }
            }
        }


        document.querySelector(".keresoTartalom").innerHTML = `
                <div >
                            <div class="card szokartya">
                                <div class="card-body ">
                                    <h5 class="card-title">${szo}</h5>
                                    <h6 class="card-subtitle mb-2 text-body-secondary">${ejtes == "" ? "nincs kiejtés" : ejtes}</h6>
                                    <ul class="card-text">
                                         <li><span class="fw-bold">Szófajok:</span><br> ${szofajTomb.length == 0 ? "nincs tatálat" : szofajTomb.join(", ")}</li>
                                         <li><span class="fw-bold">Szinonima:</span><br> ${szinonimaTomb.length == 0 ? "nincs tatálat" : szinonimaTomb.join(", ")}</li> 
                                         <li><span class="fw-bold">Ellentétek:</span><br> ${ellentetekTomb.length == 0 ? "nincs tatálat" : ellentetekTomb.join(", ")}</li>
                                         <li><span class="fw-bold">Példa:</span><br> ${peldaTomb.length == 0 ? "nincs találat" : peldaTomb.join("<br>")}</li>
                                    </ul>
                                    <button class="btn btn-primary ms-3 text-white" data-bs-toggle="modal" data-bs-target="#exampleModal">Mentés</button>
                                </div>
                            </div>
                        </div> 
            `;


    } catch (error) {
        document.querySelector(".keresoTartalom").innerHTML = "";
        document.querySelector(".nincsTalalat").innerHTML = `Nins találat! <i class="bi bi-ban text-danger"></i>`;
    }
}

document.querySelector(".mentve").addEventListener("click", () => {
    magyarSzo = document.querySelector(".magyarSzo").value;
    magyarSzo.trim();
    magyarSzo.toLowerCase();
    if(magyarSzo == "" || magyarSzo[0] == " " || magyarSzo < 0 ||magyarSzo > 0){
        document.querySelector(".modal .modal-body .magyarSzo").classList.add("border-danger");
        document.querySelector(".figyelmezteto").innerHTML = "Nem lehet üres és nem lehet szám!";
    }else{
        document.querySelector(".modal .modal-body .magyarSzo").classList.remove("border-danger");
        document.querySelector(".figyelmezteto").innerHTML = "";
        mentve();
    }
})
var nemMentem = false;
async function mentve() {
    var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar");
    var data = await response.json();
    for (let i = 0; i < data.length; i++) {
        const dataSzo = data[i].angolszo;
        if (szo == dataSzo) {
            nemMentem = true;
        }
    }

    if (nemMentem == true) {
        document.querySelector(".modal .modal-header").classList.add("bg-warning");
        document.querySelector(".modal .modal-title").classList.add("text-white");
        document.querySelector(".modal .modal-header").innerHTML = `<h5 class="modal-title  text-white">Már van ilyen mentett szava!</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>`
        document.querySelector(".modal .modal-body").innerHTML = ` <p> </p>`
        document.querySelector(".modal .modal-footer").innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal" onclick="vissza()">Ok</button>`
    } else {
        mentes();
    }
}
function sikerModal() {
    elmentettSzavak.push(szo);
    document.querySelector(".modal .modal-header").classList.add("bg-success");
    document.querySelector(".modal .modal-title").classList.add("text-white");
    document.querySelector(".modal .modal-header").innerHTML = `<h5 class="modal-title  text-white">Sikeres mentés!</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>`
    document.querySelector(".modal .modal-body").innerHTML = ` <p>A szó sikeresen mentve a könyvtárba! </p>`
    document.querySelector(".modal .modal-footer").innerHTML = `<button type="button" class="btn btn-secondary" data-bs-dismiss="modal" onclick="vissza()">Ok</button>`
}
function vissza() {
    document.querySelector(".modal .modal-header").classList.remove("bg-warning");
    document.querySelector(".modal .modal-header").classList.remove("bg-success");
    document.querySelector(".modal .modal-title").classList.remove("text-white");
    document.querySelector(".modal .modal-header").innerHTML = `<h5 class="modal-title">Írjon magyar fordítást</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>`
    document.querySelector(".modal .modal-body").innerHTML = `  <input type="text" class=" form-control magyarSzo" placeholder="Pl.: macska " aria-label="Username"
                            aria-describedby="basic-addon1">`
    document.querySelector(".modal .modal-footer").innerHTML = `<button type="button" class="btn btn-secondary " onclick="mentve()"  data-bs-target="#exampleModal">Ok</button>
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Mégsem</button>`
}


async function mentes() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                "angolszo": szo,
                "ejtes": ejtes,
                "magyarszo": magyarSzo,
                "szofajok": szofajTomb,
                "szinonimak": szinonimaTomb,
                "ellentetek": ellentetekTomb,
                "peldak": peldaTomb
            })
        });
        var data = await response.json();
        if (data["message"] == "Data created") {
            sikerModal();
        }
    } catch (error) {
        alert("Hiba " + error)
    }
} 
