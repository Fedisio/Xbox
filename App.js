const $ = selector => document.querySelector(selector);

function tick() {
  const date = new Date();

  $('#clock').textContent = date.toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

tick();
setInterval(tick, 15000);

function toast(message) {
  const element = $('#toast');

  element.textContent = message;
  element.classList.add('show');

  setTimeout(() => {
    element.classList.remove('show');
  }, 3800);
}

$('#connectInfo').addEventListener('click', () => {
  toast(
    'Per i controlli reali serve l’app Xbox oppure un ponte locale compatibile. La sola PWA non può autenticarsi direttamente alla console.'
  );
});

document.querySelectorAll('.command').forEach(button => {
  button.addEventListener('click', () => {
    toast(button.dataset.msg);
  });
});

function answer() {
  const question = $('#jarvisInput').value.trim().toLowerCase();

  let response =
    'Non ho ancora accesso ai dati live della Xbox. Questa versione è il pannello grafico iniziale.';

  if (question.includes('stato') || question.includes('online')) {
    response =
      'Stato console: non verificabile da questa pagina. Apri l’app Xbox per controllare la connessione.';
  } else if (
    question.includes('batteria') ||
    question.includes('controller')
  ) {
    response =
      'La batteria del controller non è esposta a questa dashboard.';
  } else if (question.includes('amici')) {
    response =
      'Per vedere amici e chat, usa la sezione social dell’app Xbox.';
  } else if (
    question.includes('spegni') ||
    question.includes('accendi')
  ) {
    response =
      'Per alimentazione e avvio remoto usa le funzioni supportate dall’app Xbox e le impostazioni di alimentazione della console.';
  }

  $('#response').textContent = response;
  $('#jarvisInput').value = '';
}

$('#sendCommand').addEventListener('click', answer);

$('#jarvisInput').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    answer();
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
