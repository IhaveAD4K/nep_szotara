var szo, ejtes, szinonima, ellentet, szofaj, pelda;

document.querySelector(".keresoGomg").addEventListener("click", () => {
    getSzotar();
})

async function getSzotar() {
    var keresettSzo = document.querySelector(".keresoSzo").value;
    keresettSzo.toLowerCase();
    try {
        var response = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + keresettSzo);
        var data = await response.json();
        szo = data[0].word;
        ejtes = data[0].phonetics[1].text;
        var szofajok = [];
        var szinonimak = [];
        var ellentetek = [];
        for (let index = 0; index < data[0].meanings[0].synonyms.length; index++) {
            szinonima = data[0].meanings[0].synonyms[index];
            szinonimak.push(szinonima);
        }
       /*  for (let index = 0; index < szofajHossz; index++) {
            
            ellentet = data[0].meanings[index].antonyms[0];
            szofaj = data[0].meanings[index].partOfSpeech;
            pelda = data[0].meanings[index].definitions[0].example;
            szofajok.push(szofaj);
            
            ellentetek.push(ellentet);
        } */
        
        document.querySelector(".keresoTartalom").innerHTML = `
                <div class="">
                            <div class="card">
                                <div class="card-body ">
                                    <h5 class="card-title">${szo}</h5>
                                    <h6 class="card-subtitle mb-2 text-body-secondary">${ejtes}</h6>
                                    <ul class="card-text">
                                         <li>Szófajok: ${szofajok}</li>
                                         <li>Szinonima:<br> ${szinonimak == null ? "nincs" : szinonimak}</li> 
                                         <li>Ellentétek: ${ellentet == null ? "nincs" : ellentetek}</li>
                                         <li>Példa: ${pelda}</li>
                                    </ul>
                                </div>
                            </div>
                        </div> 
            `;
    } catch (error) {
        alert(error); /* modalt betenni!! */
    }
}
/* hozzáadni egy if else */