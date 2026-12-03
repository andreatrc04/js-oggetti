// Bonus 1 · Le zucchine dell'orto
// La consegna è nel README, alla voce "Bonus 1 · Le zucchine dell'orto".

// # I dati: sono già pronti, non cambiarli.
// peso in grammi, lunghezza in centimetri
const raccoltaZucchine = [
  { varieta: 'Romanesca', peso: 210, lunghezza: 18 },
  { varieta: 'Nera di Milano', peso: 180, lunghezza: 16 },
  { varieta: 'Tonda di Piacenza', peso: 250, lunghezza: 10 },
  { varieta: 'Genovese', peso: 150, lunghezza: 14 },
  { varieta: 'Romanesca', peso: 230, lunghezza: 20 },
  { varieta: 'Trombetta', peso: 300, lunghezza: 35 },
  { varieta: 'Tonda di Nizza', peso: 120, lunghezza: 8 },
  { varieta: 'Genovese', peso: 160, lunghezza: 15 },
  { varieta: 'Nera di Milano', peso: 190, lunghezza: 17 },
  { varieta: 'Bianca di Trieste', peso: 140, lunghezza: 12 },
];
let pesoTotaleZucchine = 0;
const zucchineLungheAlmeno15 = [];
const zucchineLungheMenoDi15 = [];
let pesoTotaleZucchineLungeAlmeno15 = 0;
let pesoTotaleZucchineLungheMenoDi15 = 0;
raccoltaZucchine.forEach((zucchina) => {
  pesoTotaleZucchine += zucchina.peso
  if (zucchina.lunghezza >= 15) {
    zucchineLungheAlmeno15.push(zucchina);
  } else {
    zucchineLungheMenoDi15.push(zucchina);
  }
})

zucchineLungheAlmeno15.forEach((zucchina) => {
  pesoTotaleZucchineLungeAlmeno15 += zucchina.peso;
})
zucchineLungheMenoDi15.forEach((zucchina) => {
  pesoTotaleZucchineLungheMenoDi15 += zucchina.peso;
})
console.log(`Zucchine raccolte: ${raccoltaZucchine.length}`);
console.log(`Peso totale: ${pesoTotaleZucchine} g`);
console.log(`Lunghe (da 15 cm in su): ${zucchineLungheAlmeno15.length}, ${pesoTotaleZucchineLungeAlmeno15} g`);
console.log(`Corte (sotto i 15 cm): ${zucchineLungheMenoDi15.length}, ${pesoTotaleZucchineLungheMenoDi15} g`);