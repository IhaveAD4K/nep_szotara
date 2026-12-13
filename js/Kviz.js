var szavakLista = [
    "house", "tree", "river", "book", "window", "garden", "mountain", "friend", "music", "city",
    "run", "jump", "write", "listen", "build", "travel", "climb", "laugh", "dance", "think",
    "happy", "small", "bright", "quiet", "heavy", "young", "cold", "strange", "brave", "clever",
    "quickly", "slowly", "always", "never", "often", "quietly", "carefully", "happily", "together", "suddenly"
];
var szofajTipusok = ["noun", "verb", "adjective", "adverb"]; 
var szofajNevek = ["Főnév", "Ige", "Melléknév", "Határozószó"];
var szavak = [];

document.querySelector(".ujJatek").addEventListener("click", () => {
    ujJatek();
});

async function ujJatek() {
    try {
        var uj = [];

        while (uj.length < 6) {
            var szo = szavakLista[Math.floor(Math.random() * szavakLista.length)];
            
            var mar = false;
            for (let i = 0; i < uj.length; i++) {
                if (uj[i].getSzo() == szo) {
                    mar = true;
                }
            }

            if (!mar) {
                var response = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + szo);
                var data = await response.json();

                var szofajok = [];
                for (let i = 0; i < data[0].meanings.length; i++) {
                    szofajok.push(data[0].meanings[i].partOfSpeech);
                }
                uj.push(new KvizSzo(szo, szofajok));
            }
        }

        szavak = uj;
        kiir();
    } catch (error) {
        document.querySelector(".kartyak").innerHTML = "Nem sikerült betölteni a szavakat!";
    }
}

function valasz(index, szofaj) {
    if (szavak[index].getValasz() == "") {
        szavak[index].setValasz(szofaj);
        kiir();
    }
}

function kiir() {
    var kartyak = document.querySelector(".kartyak");
    kartyak.innerHTML = "";

    for (let i = 0; i < szavak.length; i++) {
        var gombok = "";

        for (let j = 0; j < szofajTipusok.length; j++) {
            var keret = "";
            if (szavak[i].getValasz() == szofajTipusok[j]) {
                if (szavak[i].joE()) {
                    keret = " border border-4 border-success";
                } else {
                    keret = " border border-4 border-danger";
                }
            }
            gombok += `<button type="button" class="btn btn-primary text-white${keret}" onclick="valasz(${i}, '${szofajTipusok[j]}')">${szofajNevek[j]}</button>`;
        }

        var kep = "";
        if (szavak[i].getValasz() != "") {
            if (szavak[i].joE()) {
                kep = `<img src="img/jo.jpg" class="kep mx-auto mb-3" alt="jó válasz">`;
            } else {
                kep = `<img src="img/halal2.jpg" class="kep mx-auto mb-3" alt="rossz válasz">`;
            }
        }

        kartyak.innerHTML += `
            <div class="col-12 col-md-6 col-lg-4">
                <div class="card h-100 text-center">
                    <div class="card-header fs-4">${szavak[i].getSzo()}</div>
                    <div class="card-body d-flex flex-wrap justify-content-center align-content-start gap-2">${gombok}</div>
                    ${kep}
                </div>
            </div>`;
    }
}

ujJatek();  