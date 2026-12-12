class MentettSzavak {
    #angolSzo;
    #magyarSzo;
    #ejtes;
    #szofajTomb = [];
    #szinonimaTomb = [];
    #ellentetekTomb = [];
    #peldaTomb = [];

    constructor(angolSzo, magyarSzo, ejtes, szofajTomb, szinonimaTomb, ellentetekTomb, peldaTomb) {
        this.setAngol(angolSzo);
        this.setMagyar(magyarSzo)
        this.setEjtes(ejtes);
        this.setSzofajTomb(szofajTomb);
        this.setSzinonimaTomb(szinonimaTomb);
        this.setEllentetTomb(ellentetekTomb);
        this.setPeldaTomb(peldaTomb);
    }
    setAngol(angolSzo) {
        if (angolSzo == "" || angolSzo == " " || angolSzo < 0 || angolSzo > 0) {
            this.#angolSzo = "Nincs angol szó";
        } else {
            this.#angolSzo = angolSzo;
        }
    }
    setMagyar(magyarSzo) {
        if (magyarSzo == "" || magyarSzo == " " || magyarSzo < 0 || magyarSzo > 0) {
            this.#magyarSzo = "Nincs magyar szó";
        } else {
            this.#magyarSzo = magyarSzo;
        }
    }
    setEjtes(ejtes) {
        if (ejtes == "" || ejtes == " " || ejtes < 0 || ejtes > 0) {
            this.#ejtes = "Nincs kiejtése";
        } else {
            this.#ejtes = ejtes;
        }

    }
    setSzofajTomb(szofajTomb) {
        if (szofajTomb.length == 0) {
            this.#szofajTomb = "Nincs szófaja";
        } else {
            this.#szofajTomb = szofajTomb;
        }
    }
    setSzinonimaTomb(szinonimaTomb) {
        if (szinonimaTomb.length == 0) {
            this.#szinonimaTomb = "Nincs szinonimája";
        } else {
            this.#szinonimaTomb = szinonimaTomb;
        }

    }
    setEllentetTomb(ellentetekTomb) {
        if (ellentetekTomb.length == 0) {
            this.#ellentetekTomb = "Nincs ellentéte";
        } else {
            this.#ellentetekTomb = ellentetekTomb;
        }

    }
    setPeldaTomb(peldaTomb) {
        if (peldaTomb.length == 0) {
            this.#peldaTomb = "Nincs példamondata";
        } else {
            this.#peldaTomb = peldaTomb;
        }

    }

    getAngol() {
        return this.#angolSzo;
    }
    getMagyar() {
        return this.#magyarSzo;
    }
    getEjtes() {
        return this.#ejtes;
    }
    getSzofajTomb() {
        return this.#szofajTomb;
    }
    getSzinonimaTomb() {
        return this.#szinonimaTomb;
    }
    getEllentetTomb() {
        return this.#ellentetekTomb;
    }
    getPeldaTomb() {
        return this.#peldaTomb;
    }
    toString() {
        return "{" + this.getAngol() + ";" + this.getEjtes() + ";" + this.getMagyar() + ";" + this.getSzofajTomb() + ";" + this.getSzinonimaTomb() + ";" + this.getEllentetTomb() + ";" + this.getPeldaTomb() + "}";
    }
}