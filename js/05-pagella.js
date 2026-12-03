// Traccia 05 · La pagella
// La consegna è nel README, alla voce "05 · La pagella".

// # I dati: sono già pronti, non cambiarli.
const studentePagella = {
  nome: 'Marco',
  cognome: 'Bianchi',
  classe: '3B',
  voti: [7, 8, 6, 9, 7.5],
};

console.log(`${studentePagella.nome} ${studentePagella.cognome} (${studentePagella.classe})`);
console.log(`Voti: ${studentePagella.voti.length}`);
let sommaVoti = 0;
let mediaVoti = 0;
let votoPiuAlto = studentePagella.voti[0];
for (let i = 0; i < studentePagella.voti.length; i++) {
  sommaVoti += studentePagella.voti[i];
  if (studentePagella.voti[i] > votoPiuAlto) {
    votoPiuAlto = studentePagella.voti[i];
  }

}
mediaVoti = sommaVoti / studentePagella.voti.length;
console.log(`Media: ${mediaVoti.toFixed(2)}`);
console.log(`Voto più alto: ${votoPiuAlto}`)