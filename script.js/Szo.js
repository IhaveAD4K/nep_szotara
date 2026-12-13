class Szo{
    #szo;
    #pont;
    #x;
    #y;
    #speed;
    #container;
    #element;
    #fallInterval;

    static #score = 0;

    constructor(szo, pont, x, y, speed, container){
        this.setSzo(szo);
        this.setPont(pont);
        this.setX(x);
        this.setY(y);
        this.setSpeed(speed);
        this.setContainer(container);
        this.createSzo();
    }
    setSzo(szo){
        this.#szo = szo;
    }
    setPont(pont){
        this.#pont = pont;
    }
    setX(x){
        this.#x = x;
    }
    setY(y){
        this.#y = y;
    }
    setSpeed(speed){
        this.#speed = speed;
    }
    setContainer(container){
        this.#container = document.querySelector(container);
    }

    createSzo(){
        this.#element = document.createElement("div");
        this.#element.classList.add("szo");
        this.#element.innerHTML = this.#szo;
        this.#element.style.left = this.#x + "px";
        this.#element.style.top = this.#y + "px";
        this.#container.appendChild(this.#element);

        this.#element.addEventListener("click", ()=>{
            this.collect();
        });
    }

    collect(){
        Szo.#score += this.#pont;
        this.remove();
    }

    static resetScore(){
        Szo.#score = 0;
    }
    static getScore(){
        return Szo.#score;
    }

    fall(){
        this.#fallInterval = setInterval(() => {
            this.#y += this.#speed;
            this.#element.style.top = this.#y + "px";

            if(this.#y > this.#container.offsetHeight){
                this.remove();
            }
        }, 20)
    }

    remove(){
        clearInterval(this.#fallInterval);
        this.#element.remove();
    }

}