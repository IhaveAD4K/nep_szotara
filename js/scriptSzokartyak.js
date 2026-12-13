var i = 0;
var jo = 0;
var rossz = 0;
document.querySelector(".szoKartyak .kezdesSzo").addEventListener("click", () => {
    kartya();
})
async function kartya() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar");
        var data = await response.json();
        if (i < data.length) {
            const szo = data[i].angolszo;
            document.querySelector(".szoKartyak .card").innerHTML = `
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
        } else {
            document.querySelector(".szoKartyak .card").innerHTML = `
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
    var adottSzo = document.querySelector(".szoKartyak .card input").value;
    adottSzo.toLowerCase();
    document.querySelector(".szoKartyak .btn-secondary").classList.remove("disabled");
    if (magyarMegfelelo == adottSzo) {
        document.querySelector(".szoKartyak .form-control").classList.add("border-success");
        document.querySelector(".szoKartyak .helyesE").innerHTML = "Helyes!";
        jo++;
    } else {
        document.querySelector(".szoKartyak .form-control").classList.add("border-danger");
        document.querySelector(".szoKartyak .helyesE").innerHTML = "Helyes: " + magyarMegfelelo;
        rossz++;
    }
}
function tovabb() {
    i++;
    document.querySelector(".szoKartyak .form-control").classList.remove("border-success");
    document.querySelector(".szoKartyak .helyesE").innerHTML = "";
    document.querySelector(".szoKartyak .form-control").classList.remove("border-danger");
    kartya();
};


var limit = 0;
var joM = 0;
var rosszM = 0;
var tomb = [];
document.querySelector(".mondatKartyak .kezdesMondat").addEventListener("click", () => {
    kartyaM();
})
async function kartyaM() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f2587521749058823/nepSzotar");
        var data = await response.json();
        for (let i = 0; i < data.length; i++) {
            if (data[i].peldak.length != 0) {
                for (let j = 0; j < data[i].peldak.length; j++) {
                    var e = data[i].peldak[j];
                    tomb.push(e);

                }
            }
        }

        if (limit < 5) {
            var mEredeti = tomb[Math.floor(Math.random() * tomb.length)];
            var m = mEredeti.split(" ");
            var torlendo = tomb.indexOf(mEredeti);
            var keverTomb = [];
            while (m.length > 0) {
                var keverve = m[Math.floor(Math.random() * m.length)];
                keverTomb.push(keverve);
                var torlendoK = m.indexOf(keverve);
                m.splice(torlendoK, 1)
            }
            document.querySelector(".mondatKartyak .card").innerHTML = `
                <ul class="list-group list-group-flush py-3">
                    <li class="list-group-item text-center">5/${limit+1} ${keverTomb.join("/ ")}</li>
                </ul>
                <input type="text" class=" form-control " placeholder="Irde be ide helyesen a mondatot " aria-label="Username"
                    aria-describedby="basic-addon1" >
                <div class="card-footer text-center">
                 <p class="helyesE"></p>
                    <button type="button" class="btn btn-primary" onclick="ellenorizM(${torlendo})">Ellenorizd</button>
                    <button type="button" class="btn btn-secondary disabled" onclick="tovabbM(${torlendo})" >Tovabb</button>
                </div>`
        } else {
            document.querySelector(".mondatKartyak .card").innerHTML = `
                <ul class="list-group list-group-flush py-3">
                    <li class="list-group-item text-center">Vége!</li>
                    <li class="list-group-item text-center">Jó válasz: ${joM} </li>
                    <li class="list-group-item text-center">Rossz válasz: ${rosszM} </li>
                </ul>
                <div class="card-footer text-center">
                 <p class="helyesE"></p>
                    <button type="button" class="btn btn-secondary " onclick="kartyaM()" >Újra</button>
                </div>`
            limit = 0;
            tomb = [];
        }


    } catch (error) {
        console.log(error)
    }

}
function ellenorizM(torlendo) {
    var megoldas = tomb[torlendo];
    var adottmondat = document.querySelector(".mondatKartyak .card input").value;
    document.querySelector(".mondatKartyak .btn-secondary").classList.remove("disabled");
    if (megoldas == adottmondat) {
        document.querySelector(".mondatKartyak .form-control").classList.add("border-success");
        document.querySelector(".mondatKartyak .helyesE").innerHTML = "Helyes!";
        joM++;
    } else {
        document.querySelector(".mondatKartyak .form-control").classList.add("border-danger");
        document.querySelector(".mondatKartyak .helyesE").innerHTML = "Helyes: " + megoldas;
        rosszM++;
    }
}
function tovabbM(torlendo) {
    tomb.splice(torlendo, 1)
    limit++;
    document.querySelector(".mondatKartyak .form-control").classList.remove("border-success");
    document.querySelector(".mondatKartyak .helyesE").innerHTML = "";
    document.querySelector(".mondatKartyak .form-control").classList.remove("border-danger");
    kartyaM();
};
