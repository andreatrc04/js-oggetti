// Traccia 02 · Il profilo che cambia
// La consegna è nel README, alla voce "02 · Il profilo che cambia".

// # I dati: sono già pronti, non cambiarli.
const profiloUtente = {
  nome: 'Giulia',
  citta: 'Torino',
  telefono: '333 1234567',
  annoIscrizione: 2024,
};

console.log(`${profiloUtente.nome} vive a ${profiloUtente.citta}, telefono ${profiloUtente.telefono}`);
profiloUtente.citta = "Bologna";
profiloUtente.email = "giulia@esempio.it";
delete profiloUtente.telefono;
console.log(`${profiloUtente.nome} vive a ${profiloUtente.citta}, email ${profiloUtente.email}`);
console.log(profiloUtente.telefono);
console.log(profiloUtente);
