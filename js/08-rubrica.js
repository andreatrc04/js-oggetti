// Traccia 08 · La rubrica
// La consegna è nel README, alla voce "08 · La rubrica".

// # I dati: sono già pronti, non cambiarli.
function cercaContatto(event) {
  event.preventDefault();
  const nomeCercato = campoNome.value.trim()
  if (nomeCercato === "") {
    risposta.classList.add("errore");
    risposta.innerText = "Scrivi un nome"
  } else {
    const contattoTrovato = rubricaContatti.find((contatto) => contatto.nome === nomeCercato);

    if (contattoTrovato === undefined) {
      risposta.classList.add("errore");
      risposta.innerText = `Nessun contatto con il nome ${nomeCercato}`
    } else if (contattoTrovato.email === undefined) {
      risposta.classList.remove("errore")
      risposta.innerHTML = `<strong>${contattoTrovato.nome}</strong> · ${contattoTrovato.telefono} · email non indicata`;
    } else {
      risposta.classList.remove("errore")
      risposta.innerHTML = `<strong>${contattoTrovato.nome}</strong> · ${contattoTrovato.telefono} · ${contattoTrovato.email}`;
    }
  }
}

const rubricaContatti = [
  { nome: 'Anna', telefono: '333 1111111', email: 'anna@esempio.it' },
  { nome: 'Bruno', telefono: '347 2222222', email: 'bruno@esempio.it' },
  { nome: 'Carla', telefono: '320 3333333', email: 'carla@esempio.it' },
  { nome: 'Davide', telefono: '339 4444444' },
];

const moduloRicerca = document.getElementById("modulo-ricerca");
const campoNome = document.getElementById("campo-nome");
const risposta = document.getElementById("scheda-contatto");
moduloRicerca.addEventListener("submit", cercaContatto)