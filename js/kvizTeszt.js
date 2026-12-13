
var kviz = new KvizSzo("Cat", "noun");

console.assert(kviz.toString() === "{ Cat; noun ; }", "Hiba a construktor működésében");

console.assert(kviz.getSzo() === "Cat", "Hiba a getSzo() metódusban, nem engedi a megfelelő értéket");
console.assert(kviz.getSzofajok() === "noun", "Hiba a getSzofajok() metódusban,nem  engedi a megfelelő értéket");
kviz.setSzo("");
console.assert(kviz.getSzo() === "nincs", "Hiba a getSzo() metódusban,  engedi a nem megfelelő értéket");
kviz.setSzofajok("");
console.assert(kviz.getSzo() === "nincs", "Hiba a getSzofajok() metódusban,  engedi a nem megfelelő értéket");

