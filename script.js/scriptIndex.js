var szo, ejtes;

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
        var szofajTomb = [];
        var szinonimaTomb = [];
        var ellentetekTomb = [];
        var peldaTomb = [];
        for (let index = 0; index < data[0].meanings.length; index++) {
            szofajok = data[0].meanings[index].partOfSpeech;
            szofajTomb.push(szofajok);
        }
        for (let index = 0; index < data[0].meanings.length; index++) {
            var szinonimak = data[0].meanings[index].synonyms;
            for (let i = 0; i < szinonimak.length; i++) {
                if(!szinonimaTomb.includes(szinonimak[i])){
                    szinonimaTomb.push(szinonimak[i]);
                }
                
            }
        }
        for (let index = 0; index < data[0].meanings.length; index++) {
            var ellentetek = data[0].meanings[index].antonyms;
            for (let i = 0; i < ellentetek.length; i++) {
                if(!ellentetekTomb.includes(ellentetek[i])){
                    ellentetekTomb.push(ellentetek[i]);
                }
                
            }
        }
        for (let index = 0; index < data[0].meanings.length; index++) {
            var defenicio = data[0].meanings[index].definitions;
            for (let i = 0; i < defenicio.length; i++) {
                var peldak = defenicio[i].example;

                if(!peldaTomb.includes(peldak)  ){
                    peldaTomb.push(peldak);
                }
            }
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
                                         <li><span class="fw-bold">Szófajok:</span><br> ${szofajTomb.length == 0  ? "nincs tatálat" : szofajTomb.join(", ")}</li>
                                         <li><span class="fw-bold">Szinonima:</span><br> ${szinonimaTomb.length == 0 ? "nincs tatálat" : szinonimaTomb.join(", ")}</li> 
                                         <li><span class="fw-bold">Ellentétek:</span><br> ${ellentetekTomb.length == 0  ? "nincs tatálat" : ellentetekTomb.join(", ")}</li>
                                         <li><span class="fw-bold">Példa:</span> ${peldaTomb.length == 0 ? "nincs találat" : peldaTomb.join("<br>")}</li>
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
/* cat szónál nincs példa ? */