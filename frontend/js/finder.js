const finder = document.querySelector('#finder');
const panel = document.querySelector('#results');
const posters = document.querySelector('.posters');
const heading = panel.querySelector('h2');

function renderPick({film, reason}) {
  const row = document.createElement('li');
  const image = document.createElement('img');
  image.src = 'assets/posters/' + film.id + '.svg';
  image.alt = '';
  const info = document.createElement('div');
  const name = document.createElement('strong');
  const details = document.createElement('div');
  const why = document.createElement('span');
  name.textContent = film.title;
  details.textContent = [film.genre, film.mood, film.minutes + ' min'].join(' · ');
  why.textContent = reason;
  info.append(name, details, why);
  row.append(image, info);
  return row;
}

function clearResults() {
  panel.hidden = true;
  posters.hidden = false;
}

finder.addEventListener('input', clearResults);
panel.querySelector('button').onclick = () => {
  clearResults();
  finder.elements.genre.focus();
};

finder.onsubmit = event => {
  event.preventDefault();
  const preferences = Object.fromEntries(new FormData(finder));
  preferences.minutes = Number(preferences.minutes);
  const picks = preview(preferences);
  panel.querySelector('ol').replaceChildren(...picks.map(renderPick));
  heading.textContent = picks.length ? 'Your sample picks' : 'No films fit these choices';
  panel.querySelector('p').hidden = picks.length > 0;
  posters.hidden = true;
  panel.hidden = false;
  heading.focus({preventScroll: true});
  panel.scrollIntoView({block: 'nearest'});
};
finder.querySelector('button').disabled = false;
