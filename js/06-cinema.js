// Traccia 06 · I posti del cinema
// La consegna è nel README, alla voce "06 · I posti del cinema".

// # I dati: sono già pronti, non cambiarli.
// Tre file da cinque posti. La prima fila è salaCinema[0], il primo posto di una fila è [0].
const salaCinema = [
  ['libero', 'occupato', 'occupato', 'libero', 'libero'],
  ['occupato', 'occupato', 'libero', 'libero', 'occupato'],
  ['libero', 'libero', 'libero', 'occupato', 'occupato'],
];

salaCinema[1][2] = "occupato";
console.log("Prenotato: fila 2, posto 3");

let contaPostiLiberiTotali = 0;
let totalePosti = 0;
for (let i = 0; i < salaCinema.length; i++) {
  let contaPostiLiberiInFila = 0;
  for (let j = 0; j < salaCinema[i].length; j++) {
    if (salaCinema[i][j] === "libero") {
      contaPostiLiberiInFila++;
      contaPostiLiberiTotali++;
      totalePosti++;
    } else {
      totalePosti++
    }
  }
  console.log(`Fila ${i + 1}, posti liberi: ${contaPostiLiberiInFila}`)
}
console.log(`Totale posti liberi: ${contaPostiLiberiTotali} su ${totalePosti}`)