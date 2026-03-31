const adjectives = [
  'sunny', 'happy', 'bright', 'tiny', 'funny', 'shiny', 'jolly',
  'brave', 'quick', 'silly', 'lucky', 'cozy', 'fluffy', 'bouncy',
];

const nouns = [
  'mango', 'tiger', 'panda', 'apple', 'bunny', 'puppy', 'kitty',
  'lemon', 'melon', 'lotus', 'parrot', 'frog', 'robin', 'daisy',
  'cloud', 'berry', 'acorn', 'tulip', 'zebra', 'maple',
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Generates a child-friendly username like "happy-tiger-42" */
export function generateUsername(displayName) {
  const clean = displayName
    .toLowerCase()
    .replace(/[^a-z]/g, '')
    .slice(0, 8);
  const num = Math.floor(10 + Math.random() * 90);
  return `${clean || pick(adjectives)}-${pick(nouns)}-${num}`;
}

/** Generates a child-friendly password like "mango77" */
export function generatePassword() {
  const word = pick(nouns);
  const num = Math.floor(10 + Math.random() * 90);
  return `${word}${num}`;
}
