export function findGameById(games, gameId) {
  return games.find(game => game.id === gameId) || null;
};

export function filterByGenre(games, genre) {
  return games.filter(game => game.genre.toLowerCase() === genre.toLowerCase());
};

export function generateId(games) {
  const ids = games.map(game => game.id);
  return ids.length ? Math.max(...ids) + 1 : 1;
};

export function validateGame(game) {
  const errors = [];

  if (!game.name || typeof game.name !== 'string') {
    errors.push('name is required and must be a string');
  }

  if (!game.genre || typeof game.genre !== 'string') {
    errors.push('genre is required and must be a string');
  }

  if (!game.releaseYear || typeof game.releaseYear !== 'number') {
    errors.push('releaseYear is required and must be a number');
  }

  if (!game.minPlayers || typeof game.minPlayers !== 'number') {
    errors.push('minPlayers is required and must be a number');
  }

  if (!game.maxPlayers || typeof game.maxPlayers !== 'number') {
    errors.push('maxPlayers is required and must be a number');
  }

  if (!game.description || typeof game.description !== 'string') {
    errors.push('description is required and must be a string');
  }

  if (typeof game.minPlayers === 'number' &&
      typeof game.maxPlayers === 'number' &&
      game.minPlayers > game.maxPlayers) {
    errors.push('minPlayers cannot be greater than maxPlayers');
  }

  return errors;
}