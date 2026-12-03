// Traccia 04 · Il meteo a scelta
// La consegna è nel README, alla voce "04 · Il meteo a scelta".

// # I dati: sono già pronti, non cambiarli.

function mostraMeteo() {
  const dato = campoDato.value;
  if (meteoMilano[dato] === undefined) {
    rispostaMeteo.innerText = `${dato}: dato non disponibile`;
  } else {
    rispostaMeteo.innerText = `${dato}: ${meteoMilano[dato]}`;
  }
};

const meteoMilano = {
  temperatura: '12 °C',
  vento: '8 km/h',
  umidita: '70%',
  cielo: 'nuvoloso',
};

const pulsanteMostra = document.getElementById("pulsante-mostra");
const campoDato = document.getElementById("campo-dato");
const rispostaMeteo = document.getElementById("risposta-meteo")
pulsanteMostra.addEventListener("click", mostraMeteo);