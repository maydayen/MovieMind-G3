// Fictional UI fixtures. No service calls or saved preferences.
const films = [
  { id: 'orbit', title: 'Signal from Callisto', genre: 'Sci-Fi', mood: 'Exciting', minutes: 129 },
  { id: 'june', title: 'Postcards from June', genre: 'Romance', mood: 'Emotional', minutes: 112 },
  { id: 'trail', title: 'The Quiet Trail', genre: 'Adventure', mood: 'Relaxing', minutes: 79 },
  { id: 'parade', title: 'A Very Small Parade', genre: 'Comedy', mood: 'Uplifting', minutes: 88 },
  { id: 'ferry', title: 'The Midnight Ferry', genre: 'Thriller', mood: 'Suspenseful', minutes: 101 },
  { id: 'ice', title: 'Under the Ice', genre: 'Drama', mood: 'Emotional', minutes: 96 }
];

function preview({genre, mood, minutes}) {
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) return [];
  const open = genre === 'Any' && mood === 'Any';
  return films.filter(film => film.minutes <= minutes).map(film => {
    const sameGenre = genre === film.genre;
    const sameMood = mood === film.mood;
    const reason = sameGenre && sameMood ? 'Matches your genre and mood'
      : sameGenre ? 'Matches your genre' : sameMood ? 'Matches your mood'
      : 'Fits your time limit';
    return { film, reason, score: Number(sameGenre) + Number(sameMood) };
  }).filter(pick => open || pick.score)
    .sort((a, b) => b.score - a.score || a.film.minutes - b.film.minutes);
}
