var velemeny = new Velemeny("Anna", "Nagyon tetszik");

console.assert(velemeny.toString() === "{ Anna; Nagyon tetszik }", "Hiba a construktor működésében");

velemeny.setNev("A");
console.assert(velemeny.getNev() === "névtelen", "Hiba a getNev() metódusban, engedi a nem megfelelő nevet");
velemeny.setNev("Anna");
console.assert(velemeny.getNev() === "Anna", "Hiba a getNev() metódusban, nem engedi a megfelelő nevet");
velemeny.setSzoveg("Az oldal nem működik");
console.assert(velemeny.getSzoveg() === "Az oldal nem működik", "Hiba a getSzoveg() metódusban, nem engedi a  megfelelő szöveget");

velemeny.setSzoveg(-1);
console.assert(velemeny.getSzoveg() === "nincs szöveg", "Hiba a getSzoveg() metódusban, engedi a nem megfelelő szöveget");
velemeny.setSzoveg("");
console.assert(velemeny.getSzoveg() === "nincs szöveg", "Hiba a getSzoveg() metódusban, engedi a nem megfelelő szöveget");

