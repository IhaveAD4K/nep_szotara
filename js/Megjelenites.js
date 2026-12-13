class Megjelenites {
    #angolSzo;
    #magyarSzo;
    #ejtes;
    #szofajok = [];
    #szinonimak = [];
    #ellentetek = [];
    #peldak = [];
    #container;
    #index;
    constructor(container, angolSzo, magyarSzo, ejtes, szofajok, szinonimak, ellentetek, peldak, i) {
        this.setContainer(container);
        this.setAngol(angolSzo);
        this.setMagyar(magyarSzo);
        this.setEjtes(ejtes);
        this.setSzofajok(szofajok);
        this.setSzinonimak(szinonimak);
        this.setEllentetek(ellentetek);
        this.setPelda(peldak);
        this.setIndex(i);
    }
    setContainer(container) {
        this.#container = document.querySelector(container)
    }
    setAngol(angolSzo) {
        if (angolSzo < 0 || angolSzo > 0 || angolSzo == "" || angolSzo == " ") {
            this.#angolSzo = "Nincs angol szó"
        } else {
            this.#angolSzo = angolSzo;
        }
    }
    setMagyar(magyarSzo) {
        if (magyarSzo < 0 || magyarSzo > 0 || magyarSzo == "" || magyarSzo == " ") {
            this.#magyarSzo = "Nincs magyar szó"
        } else {
            this.#magyarSzo = magyarSzo;
        }
    }
    setEjtes(ejtes) {
        if (ejtes < 0 || ejtes > 0 || ejtes == "" || ejtes == " ") {
            this.#ejtes = "Nincs kiejtés"
        } else {
            this.#ejtes = ejtes;
        }
    }
    setSzofajok(szofajok) {
        if (szofajok.length == 0) {
            this.#szofajok = "Nincs szófaj"
        } else {
            this.#szofajok = szofajok;
        }
    }
    setSzinonimak(szinonimak) {
        if (szinonimak.length == 0) {
            this.#szinonimak = "Nincs szinonima"
        } else {
            this.#szinonimak = szinonimak;
        }
    }
    setEllentetek(ellentetek) {
        if (ellentetek.length == 0) {
            this.#ellentetek = "Nincs ellentet"
        } else {
            this.#ellentetek = ellentetek;
        }
    }
    setPelda(peldak) {
        if (peldak.length == 0) {
            this.#peldak = "Nincs példa"
        } else {
            this.#peldak = peldak;
        }
    }
    setIndex(index){
        if(index < 0){
            this.#index = 0;
        }else{
            this.#index = index;
        }
    }
    getContainer() {
        return this.#container;
    }
    getAngol() {
       return this.#angolSzo;
    }
    getMagyar() {
       return this.#magyarSzo;
    }
    getEjtes() {
       return  this.#ejtes;
    }
    getSzofajok() {
       return this.#szofajok; 
    }
    getSzinonimak() {
      return this.#szinonimak;
    }
    getEllentetek() {
       return this.#ellentetek; 
    }
    getPelda() {
       return this.#peldak;
    }
    getIndex(){
       return this.#index;
    }
    mentesKonyvtarba() {
                this.#container.innerHTML += `
                <div class="accordion-item ">
                    <h2 class="accordion-header">
                        <button class="accordion-button " type="button" data-bs-toggle="collapse"
                            data-bs-target="#collapse${this.#index}" aria-expanded="true" aria-controls="collapse${this.#index}">
                            ${this.#angolSzo} - ${this.#magyarSzo}
                        </button>
                    </h2>
                    <div id="collapse${this.#index}" class="accordion-collapse collapse " data-bs-parent="#accordionExample">
                        <div class="accordion-body ">
                           <ul><li><span class="fw-bold">Kiejtés:</span><br> ${this.#ejtes.length == 0 ? "Nincs kiejtés" : this.#ejtes}</li>
                                <li><span class="fw-bold">Szófajok:</span><br> ${this.#szofajok.length == 0 ? "Nincs szófaj" : this.#szofajok}</li>
                                <li><span class="fw-bold">Szinonima:</span><br> ${this.#szinonimak.length == 0 ? "Nincs szinonima" : this.#szinonimak}</li> 
                                <li><span class="fw-bold">Ellentétek:</span><br> ${this.#ellentetek.length == 0 ? "Nincs ellentet" : this.#ellentetek}</li>
                                <li><span class="fw-bold">Példa:</span><br> ${this.#peldak.length == 0 ? "Nincs példat" : this.#peldak}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                `

    }
    toString() {
        return "{" + this.getContainer() +";"+ this.getAngol() +";"+ this.getMagyar() +";"+ this.getEjtes() +";"+ this.getSzofajok() +";"+ this.getSzinonimak() +";"+ this.getEllentetek() +";"+ this.getPelda() +";"+ this.getIndex() +";"+ "}";
    }

}
