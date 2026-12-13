class KvizSzo {
    #szo;
    #szofajok;
    #valasz;

    constructor(szo, szofajok) {
        this.setSzo(szo);
        this.setSzofajok(szofajok);
        this.setValasz("");
    }

    setSzo(szo) {
        if (szo != "") {
            this.#szo = szo;
        }else{
            this.#szo = "nincs"
        }

    }

    setSzofajok(szofajok) {
        if (szofajok != "") {
            this.#szofajok = szofajok;
        } else{
            this.#szofajok = "nincs"
        }

    }

    setValasz(valasz) {
            this.#valasz = valasz;
    

    }

    getSzo() {
        return this.#szo;
    }

    getSzofajok() {
        return this.#szofajok;
    }

    getValasz() {
        return this.#valasz;
    }

    joE() {
        for (let i = 0; i < this.#szofajok.length; i++) {
            if (this.#szofajok[i] == this.#valasz) {
                return true;
            }
        }
        return false;
    }
    toString(){
        return "{ "+ this.getSzo() +"; " + this.getSzofajok()+ " ; " + this.getValasz() + "}"
    }
}   