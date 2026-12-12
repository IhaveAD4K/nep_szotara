class KvizSzo{
    #szo;
    #szofajok;

    constructor(szo, szofajok){
        this.setSzo(szo)
        this.setSzofajok(szofajok)
    }
        setSzo(szo){
            this.#szo = szo;
        }

        setSzofajok(szofajok){
            this.#szofajok = szofajok;
        }
        getSzo(){
            return this.#szo;
        }
        getSzofajok(){
            return this.#szofajok;
        }
}