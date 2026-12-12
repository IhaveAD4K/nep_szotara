class Velemeny{
    #nev;
    #szoveg;

    constructor(nev, szoveg){
        this.setNev(nev);
        this.setSzoveg(szoveg);
    }

    setNev(nev){
        this.#nev = nev;
    }

    setSzoveg(szoveg){
        this.#szoveg = szoveg;
    }

    getNev(){
        return this.#nev;
    }

    getSzoveg(){
        return this.#szoveg;
    }

}