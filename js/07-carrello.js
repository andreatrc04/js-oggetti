// Traccia 07 · Il carrello della spesa
// La consegna è nel README, alla voce "07 · Il carrello della spesa".

// # I dati: sono già pronti, non cambiarli.
const carrelloSpesa = [
  { nome: 'Pasta', prezzo: 1.2, quantita: 3 },
  { nome: 'Olio', prezzo: 8.9, quantita: 1 },
  { nome: 'Parmigiano', prezzo: 12.5, quantita: 1 },
  { nome: 'Caffè', prezzo: 4.3, quantita: 2 },
  { nome: 'Vino', prezzo: 11, quantita: 2 },
];

let totalePezzi = 0;
let totaleSpesa = 0;
carrelloSpesa.forEach((prodotto) => {
  console.log(`${prodotto.nome} x ${prodotto.quantita}: ${(prodotto.prezzo * prodotto.quantita).toFixed(2)} €`);
  totalePezzi += prodotto.quantita;
  totaleSpesa += (prodotto.prezzo * prodotto.quantita);
})
console.log(`Totale: ${totaleSpesa.toFixed(2)} €`);
console.log(`Pezzi: ${totalePezzi}`);
const prodottiSuperiori10 = carrelloSpesa.filter((prodotto) => prodotto.prezzo > 10);
console.log("Sopra i 10 €: ");
prodottiSuperiori10.forEach((prodotto) => console.log(prodotto.nome));
