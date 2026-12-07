const byId = (id) => document.getElementById(id);

const editor = byId('transcripcion');
const count = byId('conteo');
const copyButton = byId('copiar-texto');
const copyStatus = byId('estado-copia');
const recordAgain = byId('volver-a-grabar');
const recordButton = byId('grabar');
const demoButton = byId('simular');
const stopButton = byId('detener-grabacion');
const recordStatus = byId('estado-grabacion');
const recordError = byId('error-grabacion');
const views = ['revision', 'grabacion', 'resultado'];

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRecord = Boolean(window.isSecureContext && SpeechRecognition);
const demoTranscript = 'Mañana vamos a ordenar los libros antes de abrir la biblioteca del barrio. Los cuentos quedan cerca de la entrada y los libros de cocina van en el estante del fondo.\n\nDejemos una mesa libre para recibir los libros que traigan los vecinos.';

let candidate = null;
let recognition = null;

function showView(view) {
  for (const name of views) {
    byId(name).hidden = name !== view;
  }

  byId(`titulo-${view}`).focus();
}

function updateEditor() {
  const text = editor.value.trim();
  const words = text ? text.split(/\s+/u).length : 0;
  count.textContent = `${words} ${words === 1 ? 'palabra' : 'palabras'}`;
  copyButton.disabled = !words;
  copyStatus.classList.remove('error');
  copyStatus.textContent = words ? '' : 'Agrega texto para copiarlo.';
}

function copyFromSelection() {
  const { selectionStart, selectionEnd } = editor;
  editor.focus({ preventScroll: true });
  editor.select();
  if (!document.execCommand('copy')) {
    throw new Error('Clipboard unavailable');
  }
  editor.setSelectionRange(selectionStart, selectionEnd);
  copyButton.focus({ preventScroll: true });
}

copyButton.addEventListener('click', async () => {
  const text = editor.value;
  copyStatus.classList.remove('error');
  copyStatus.textContent = '';
  try {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        if (editor.value !== text || byId('revision').hidden) return;
        copyFromSelection();
      }
    } else {
      copyFromSelection();
    }
    if (editor.value === text) copyStatus.textContent = 'Texto copiado.';
  } catch {
    editor.focus({ preventScroll: true });
    editor.select();
    copyStatus.classList.add('error');
    copyStatus.textContent = 'El navegador bloqueó la copia. Copia el texto seleccionado con tu dispositivo.';
  }
});

function showPreparation(message = '') {
  byId('grabando').hidden = true;
  byId('preparar').hidden = false;
  recordError.textContent = message;
}

function showRecording(status, help, canStop) {
  byId('preparar').hidden = true;
  byId('grabando').hidden = false;
  recordStatus.textContent = status;
  byId('ayuda-grabando').textContent = help;
  stopButton.hidden = !canStop;
  recordStatus.focus();
}

function showResult(text, isExample) {
  candidate = { text, isExample };
  byId('muestra-ficticia').hidden = !isExample;
  byId('texto-nuevo').textContent = text;
  showView('resultado');
}

function showRecordError(message) {
  showPreparation(message);
  recordButton.focus();
}

function startRecording() {
  if (!canRecord || recognition) return;

  let session;
  try {
    session = new SpeechRecognition();
  } catch {
    showRecordError('El navegador no pudo iniciar la grabación. Prueba con un ejemplo.');
    return;
  }

  recognition = session;
  session.lang = 'es-CL';
  session.continuous = true;
  let transcript = '';
  let error = '';

  session.onstart = () => {
    if (recognition === session) {
      showRecording('Grabando', 'Habla y detén la grabación cuando termines.', true);
    }
  };

  session.onresult = ({ results }) => {
    transcript = Array.from(results, (result) => result[0].transcript.trim()).join(' ').trim();
  };

  session.onerror = (event) => {
    error = {
      'not-allowed': 'Permite el acceso al micrófono o prueba con un ejemplo.',
      'service-not-allowed': 'El navegador bloqueó el reconocimiento de voz. Prueba con un ejemplo.',
      'audio-capture': 'No se pudo acceder al micrófono. Revisa si está conectado.',
      'no-speech': 'No se detectó voz. Acércate al micrófono e inténtalo de nuevo.',
      'network': 'El servicio de voz no está disponible. Revisa la conexión o prueba con un ejemplo.',
      'language-not-supported': 'El navegador no reconoce el español de Chile. Prueba con un ejemplo.',
    }[event.error] || 'No se pudo completar la grabación. Inténtalo de nuevo.';
  };

  session.onend = () => {
    if (recognition !== session) return;
    recognition = null;
    if (transcript) {
      showResult(transcript, false);
    } else {
      showRecordError(error || 'No se obtuvo una transcripción. Inténtalo de nuevo.');
    }
  };

  try {
    session.start();
    showRecording('Preparando la grabación', 'Si el navegador te pide acceso al micrófono, permítelo para continuar.', false);
  } catch {
    recognition = null;
    showRecordError('El navegador no pudo iniciar la grabación. Prueba con un ejemplo.');
  }
}

function returnToReview(focusTarget) {
  candidate = null;
  showView('revision');
  focusTarget.focus({ preventScroll: true });
}

editor.addEventListener('input', updateEditor);
recordAgain.addEventListener('click', () => {
  showPreparation();
  showView('grabacion');
});

recordButton.addEventListener('click', startRecording);
demoButton.addEventListener('click', () => {
  showRecording('Grabación de prueba', 'Detén la grabación para ver la transcripción ficticia.', true);
});

stopButton.addEventListener('click', () => {
  if (recognition) {
    recognition.stop();
    showRecording('Preparando la transcripción', 'Espera un momento para revisar el resultado.', false);
  } else {
    showResult(demoTranscript, true);
  }
});

byId('cancelar-grabacion').addEventListener('click', () => {
  const session = recognition;
  recognition = null;
  session?.abort();
  returnToReview(recordAgain);
});

byId('conservar').addEventListener('click', () => returnToReview(recordAgain));
byId('reemplazar').addEventListener('click', () => {
  editor.value = candidate.text;
  editor.setSelectionRange(0, 0);
  editor.scrollTop = 0;
  byId('etiqueta-transcripcion').textContent = candidate.isExample ? 'Transcripción ficticia' : 'Transcripción';
  updateEditor();
  returnToReview(byId('titulo-revision'));
  copyStatus.textContent = 'Transcripción reemplazada.';
});

if (!canRecord) {
  recordButton.hidden = true;
  demoButton.classList.add('lw-boton--principal');
  byId('ayuda-microfono').textContent = 'El reconocimiento de voz no está disponible en este navegador. Puedes probar con un ejemplo ficticio.';
} else {
  byId('ayuda-microfono').textContent = 'Al usar el micrófono, el navegador puede procesar el audio en línea. También puedes usar un ejemplo ficticio.';
}

updateEditor();
