var tesztContainer = document.createElement("div");
tesztContainer.classList.add("tesztContainer");
document.body.appendChild(tesztContainer);

var megjelenites = new Megjelenites(".tesztContainer", "Hello", "Szia", "heló", ["ige"], ["hi"], ["bye"], ["Hello world"], 1);

console.assert(megjelenites.getContainer() === tesztContainer, "HIBA: A konstruktor vagy a setContainer nem működik!");

megjelenites.setContainer(".tesztContainer");
console.assert(megjelenites.getContainer() === tesztContainer, "HIBA: A setContainer nem működik!");

var masikContainer = document.createElement("div");
masikContainer.classList.add("masikContainer");
document.body.appendChild(masikContainer);

megjelenites.setContainer(".masikContainer");
console.assert(megjelenites.getContainer() === masikContainer, "HIBA: A setContainer nem állítja át a containert!");

megjelenites.setAngol("Test");
megjelenites.setMagyar("Teszt");
megjelenites.setEjtes("teszt");
megjelenites.setSzofajok(["főnév"]);
megjelenites.setSzinonimak(["próba"]);
megjelenites.setEllentetek(["hiba"]);
megjelenites.setPelda(["Ez egy teszt."]);
megjelenites.setIndex(5);

console.assert(megjelenites.toString() === "{[object HTMLDivElement]}", "HIBA: A toString nem megfelelő értéket ad vissza!");

var uresAdatok = new Megjelenites(".tesztContainer", "", "", "", [], [], [], [], -1);

uresAdatok.mentesKonyvtarba();

console.assert(tesztContainer.innerHTML.includes("Nincs angol szó"), "HIBA: Az üres angol szó kezelése nem működik!");
console.assert(tesztContainer.innerHTML.includes("Nincs magyar szó"), "HIBA: Az üres magyar szó kezelése nem működik!");
console.assert(tesztContainer.innerHTML.includes("Nincs kiejtés"), "HIBA: Az üres kiejtés kezelése nem működik!");
console.assert(tesztContainer.innerHTML.includes("Nincs szófaj"), "HIBA: Az üres szófaj kezelése nem működik!");
console.assert(tesztContainer.innerHTML.includes("Nincs szinonima"), "HIBA: Az üres szinonima kezelése nem működik!");
console.assert(tesztContainer.innerHTML.includes("Nincs ellentet"), "HIBA: Az üres ellentét kezelése nem működik!");
console.assert(tesztContainer.innerHTML.includes("Nincs példa"), "HIBA: Az üres példa kezelése nem működik!");
console.assert(tesztContainer.innerHTML.includes("collapse0"), "HIBA: A negatív index kezelése nem működik!");

var normalAdatok = new Megjelenites(".tesztContainer", "Apple", "Alma", "epöl", ["főnév"], ["fruit"], ["vegetable"], ["I eat an apple."], 3);
normalAdatok.mentesKonyvtarba();

console.assert(tesztContainer.innerHTML.includes("Apple - Alma"), "HIBA: Az angol és magyar szavak megjelenítése nem működik!");
console.assert(tesztContainer.innerHTML.includes("epöl"), "HIBA: A kiejtés megjelenítése nem működik!");
console.assert(tesztContainer.innerHTML.includes("főnév"), "HIBA: A szófajok megjelenítése nem működik!");
console.assert(tesztContainer.innerHTML.includes("fruit"), "HIBA: A szinonimák megjelenítése nem működik!");
console.assert(tesztContainer.innerHTML.includes("vegetable"), "HIBA: Az ellentétek megjelenítése nem működik!");
console.assert(tesztContainer.innerHTML.includes("I eat an apple."), "HIBA: A példák megjelenítése nem működik!");
console.assert(tesztContainer.innerHTML.includes("collapse3"), "HIBA: Az index megjelenítése nem működik!");

console.log("A tesztek lefutottak!");