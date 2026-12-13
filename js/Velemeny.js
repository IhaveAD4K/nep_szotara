class Velemeny{
    #nev;
    #szoveg;

    constructor(nev, szoveg){
        this.setNev(nev);
        this.setSzoveg(szoveg);
    }

    setNev(nev){
        if(nev.length > 3 || nev!=""){
            this.#nev = nev;
        }else{
            this.#nev = "névtelen"
        }
    }

    setSzoveg(szoveg){
        if(szoveg.length >0 || szoveg!=""){
        this.#szoveg = szoveg;
        }
        else{
            this.#szoveg = "nincs szöveg"
        }
    }

    getNev(){
        return this.#nev;
    }

    getSzoveg(){
        return this.#szoveg;
    }

    toString(){
        return "{ "+ this.getNev()+"; "+ this.getSzoveg()+" }"
    }
}