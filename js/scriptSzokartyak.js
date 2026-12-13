var i = 0;
var jo = 0;
var rossz = 0;
document.querySelector(".kezdes").addEventListener("click", () => {
    kartya();
})
async function kartya() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar");
        var data = await response.json();
        if(i < data.length){
            const szo = data[i].angolszo;
            document.querySelector(".card").innerHTML = `
                <ul class="list-group list-group-flush py-3">
                    <li class="list-group-item text-center">${i + 1}/${data.length} ${szo}</li>
                </ul>
                <input type="text" class=" form-control " placeholder="ide írd be a fordítását! " aria-label="Username"
                    aria-describedby="basic-addon1" >
                <div class="card-footer text-center">
                 <p class="helyesE"></p>
                    <button type="button" class="btn btn-primary" onclick="ellenoriz(${i})">Ellenorizd</button>
                    <button type="button" class="btn btn-secondary disabled" onclick="tovabb()" >Tovabb</button>
                </div>`
        }else{
            document.querySelector(".card").innerHTML = `
                <ul class="list-group list-group-flush py-3">
                    <li class="list-group-item text-center">Vége!</li>
                    <li class="list-group-item text-center">Jó válasz: ${jo} </li>
                    <li class="list-group-item text-center">Rossz válasz: ${rossz} </li>
                </ul>
                <div class="card-footer text-center">
                 <p class="helyesE"></p>
                    <button type="button" class="btn btn-secondary " onclick="kartya()" >Újra</button>
                </div>`
                i = 0;
        }


    } catch (error) {
        console.log(error)
    }

}
async function ellenoriz(i) {
    var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar");
    var data = await response.json();
    const magyarMegfelelo = data[i].magyarszo;
    var adottSzo = document.querySelector(".card input").value;
    adottSzo.toLowerCase();
    document.querySelector(".btn-secondary").classList.remove("disabled");
    if (magyarMegfelelo == adottSzo) {
        document.querySelector(".form-control").classList.add("border-success");
        document.querySelector(".helyesE").innerHTML = "Helyes!";
        jo++;
    } else {
        document.querySelector(".form-control").classList.add("border-danger");
        document.querySelector(".helyesE").innerHTML = "Helyes: " + magyarMegfelelo;
        rossz++;
    }
}
function tovabb() {
    i++;
    document.querySelector(".form-control").classList.remove("border-success");
    document.querySelector(".helyesE").innerHTML = "";
    document.querySelector(".form-control").classList.remove("border-danger");
    kartya();
};
