class Velemeny{
    
    #nev;
    #szoveg;

    constructor(nev,szoveg){
        this.setNev(nev);
        this.setSzoveg(szoveg);
    }

    getNev(){
        return this.#nev;
    }

    setNev(nev){
        this.#nev = nev;
    }

    getSzoveg(){
        return this.#szoveg;
    }

    setSzoveg(szoveg){
        this.#szoveg = szoveg;
    }

    toString(){
        
    }
}