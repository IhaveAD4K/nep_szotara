class Velemeny{
    #nev;
    #szoveg;

    constructor(nev, szoveg){
        this.setNev(nev);
        this.setSzoveg(szoveg);
    }

    setNev(nev){
        if(nev.length > 3){
                    this.#nev = nev;
        }else{
            this.#nev = "névtelen"
        }
    }

    setSzoveg(szoveg){
        if(szoveg.length >2){
        this.#szoveg = szoveg;
        }
    }

    getNev(){
        return this.#nev;
    }

    getSzoveg(){
        return this.#szoveg;
    }

}