// Traccia 03 · La scheda tecnica
// La consegna è nel README, alla voce "03 · La scheda tecnica".

// # I dati: sono già pronti, non cambiarli.
const lavatriceScelta = {
  marca: 'Lavapiù',
  modello: 'L800',
  capacitaKg: 8,
  giriAlMinuto: 1200,
  classeEnergetica: 'A',
};
let contaCaratteristiche = 0;
for (let chiave in lavatriceScelta) {
  let nomeCaratteristica = chiave;
  console.log(`${nomeCaratteristica}: ${lavatriceScelta[nomeCaratteristica]}`);
  contaCaratteristiche++;
}
console.log(`Caratteristiche: ${contaCaratteristiche}`);