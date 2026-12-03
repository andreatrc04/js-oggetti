// Traccia 01 · Il libro preferito
// La consegna è nel README, alla voce "01 · Il libro preferito".

const annoCorrente = 2026;
const libroPreferito = { titolo: "Il barone rampante", autore: "Italo Calvino", anno: 1957, pagine: 288 };
console.log(`${libroPreferito.titolo} di ${libroPreferito.autore}, ${libroPreferito.anno}, ${libroPreferito.pagine} pagine`);
console.log(`Uscito ${annoCorrente - libroPreferito.anno} anni fa`);
console.log(`Autore: ${libroPreferito["autore"]}`)
console.log(libroPreferito.editore);
console.log(libroPreferito);