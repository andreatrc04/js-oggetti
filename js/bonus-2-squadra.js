// Bonus 2 · La squadra di calcetto
// La consegna è nel README, alla voce "Bonus 2 · La squadra di calcetto".

// # I dati: sono già pronti, non cambiarli.
const squadraCalcetto = {
  nome: 'I Fulmini',
  citta: 'Bari',
  allenatore: { nome: 'Sara', cognome: 'Greco', anniEsperienza: 6 },
  giocatori: [
    { nome: 'Rossi', numero: 1, ruolo: 'portiere' },
    { nome: 'Esposito', numero: 4, ruolo: 'difensore' },
    { nome: 'Ferri', numero: 7, ruolo: 'attaccante' },
    { nome: 'Conti', numero: 8, ruolo: 'centrocampista' },
    { nome: 'Galli', numero: 10, ruolo: 'attaccante' },
  ],
};
console.log(`${squadraCalcetto.nome} (${squadraCalcetto.citta})`);
console.log(`Allenatore: ${squadraCalcetto.allenatore.nome} ${squadraCalcetto.allenatore.cognome}, ${squadraCalcetto.allenatore.anniEsperienza} anni di esperienza`);
let attaccanti = squadraCalcetto.giocatori.filter((giocatore) => giocatore.ruolo === "attaccante");
squadraCalcetto.giocatori.forEach(giocatore => {
  console.log(`${giocatore.numero} · ${giocatore.nome}, ${giocatore.ruolo}`);
});
console.log(`Attaccanti: ${attaccanti.length}`);
squadraCalcetto.giocatori.push({ nome: 'Marino', numero: 11, ruolo: "attaccante" });
attaccanti = squadraCalcetto.giocatori.filter((giocatore) => giocatore.ruolo === "attaccante");
console.log(`Dopo l'acquisto: ${squadraCalcetto.giocatori.length} giocatori, ${attaccanti.length} attaccanti`);