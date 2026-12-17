const form = document.querySelector('#finder');
const results = document.querySelector('#results');
const statusLine = document.querySelector('#status');
const submit = form.querySelector('button');
const intro = document.querySelector('#intro');
document.querySelector('#help').onclick = () => document.querySelector('dialog').showModal();

let current;
form.oninput = () => {
  current?.abort();
  current = null;
  submit.disabled = false;
  results.hidden = true;
  intro.hidden = false;
  statusLine.textContent = '';
};

function showPick({ movie, reason }) {
  const row = document.createElement('li');
  const name = document.createElement('strong');
  const details = document.createElement('span');
  const why = document.createElement('span');
  name.textContent = movie.title;
  details.textContent = [movie.genre, movie.mood, movie.minutes + ' min'].join(' · ');
  why.textContent = reason;
  row.append(name, details, why);
  return row;
}

form.onsubmit = async event => {
  event.preventDefault();
  const input = Object.fromEntries(new FormData(form));
  input.minutes = Number(input.minutes);
  current?.abort();
  const request = current = new AbortController();
  const timeout = setTimeout(() => request.abort(), 8000);
  submit.disabled = true;
  statusLine.textContent = 'Finding movies…';
  results.hidden = true;
  try {
    const response = await fetch('/api/recommendations', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input), signal: request.signal
    });
    if (!response.ok) throw new Error();
    const picks = await response.json();
    if (current !== request) return;
    intro.hidden = picks.length > 0;
    statusLine.textContent = picks.length ? '' : 'No films fit. Try more time or a different mood.';
    results.querySelector('ol').replaceChildren(...picks.map(showPick));
    results.hidden = !picks.length;
    if (picks.length) results.querySelector('h2').focus({preventScroll: true});
  } catch {
    if (current === request) {
      intro.hidden = false;
      statusLine.textContent = 'MovieMind couldn’t load your picks. Please try again.';
    }
  } finally {
    clearTimeout(timeout);
    if (current === request) submit.disabled = false;
  }
};
