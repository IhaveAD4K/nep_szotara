class Megjelenites{
    #container;
    constructor(container){
        this.setContainer(container);
    }
    setContainer(container){
        this.#container = document.querySelector(container)
    }
    getContainer(){
        return this.#container;
    }
     async mentesKonyvtarba() {
        try {
            var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar");
            var data = await response.json();
            this.#container.innerHTML = "";
            for (let i = 0; i < data.length; i++) {
                const szo = data[i];
                this.#container.innerHTML += `
                <div class="accordion-item ">
                    <h2 class="accordion-header">
                        <button class="accordion-button " type="button" data-bs-toggle="collapse"
                            data-bs-target="#collapse${i}" aria-expanded="true" aria-controls="collapse${i}">
                            ${szo.angolszo} - ${szo.magyarszo}
                        </button>
                    </h2>
                    <div id="collapse${i}" class="accordion-collapse collapse " data-bs-parent="#accordionExample">
                        <div class="accordion-body ">
                           <ul><li><span class="fw-bold">Kiejtés:</span><br> ${szo.ejtes.length == 0 ? "Nincs kiejtés" : szo.ejtes}</li>
                                <li><span class="fw-bold">Szófajok:</span><br> ${szo.szofajok.length == 0 ? "Nincs szófaj" : szo.szofajok}</li>
                                <li><span class="fw-bold">Szinonima:</span><br> ${szo.szinonimak.length == 0 ? "Nincs szinonima" : szo.szinonimak}</li> 
                                <li><span class="fw-bold">Ellentétek:</span><br> ${szo.ellentetek.length == 0 ? "Nincs ellentet" : szo.ellentetek}</li>
                                <li><span class="fw-bold">Példa:</span><br> ${szo.peldak.length == 0 ? "Nincs példat" : szo.peldak}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                `
            }
        } catch (error) {
            console.log(error)
        }

    }
    toString(){
        return "{"+this.getContainer()+"}";
    }

}

