// data.jsx — IMPSTR game data + helpers (subset of WordRepository.kt)
const WORDS = {
  'Animals': ['Lion','Elephant','Giraffe','Penguin','Dolphin','Tiger','Panda','Zebra','Wolf','Eagle','Shark','Octopus','Cheetah','Koala','Flamingo','Fox'],
  'Food & Drinks': ['Pizza','Burger','Sushi','Pasta','Tacos','Ice Cream','Ramen','Burrito','Croissant','Pancake','Espresso','Bubble Tea','Gelato','Tiramisu'],
  'Countries': ['France','Japan','Brazil','Egypt','Italy','Canada','Australia','India','Mexico','Greece','Thailand','Iceland','Vietnam','Morocco'],
  'World Cities': ['Paris','London','New York','Tokyo','Rome','Barcelona','Dubai','Sydney','Amsterdam','Berlin','Istanbul','Singapore','Venice','Lisbon'],
  'Sports & Activities': ['Soccer','Basketball','Tennis','Golf','Boxing','Surfing','Skiing','Karate','Bowling','Diving','Hiking','Parkour','Pickleball'],
  'Movies & TV Shows': ['Titanic','Inception','Frozen','Avengers','Star Wars','Shrek','Interstellar','Breaking Bad','Stranger Things','The Office','Dune','Squid Game'],
  'Professions': ['Doctor','Teacher','Chef','Pilot','Firefighter','Scientist','Astronaut','Magician','Programmer','Streamer','Therapist','Designer'],
  'Famous Brands': ['Apple','Nike','Coca-Cola','Google','Ferrari','Starbucks','Tesla','PlayStation','Netflix','Lego','IKEA','Spotify'],
};

const PLAYER_COLORS = [
  'var(--player-yellow)','var(--player-purple)','var(--player-red)','var(--player-teal)',
  'var(--player-green)','var(--player-orange)','var(--player-blue)','var(--player-pink)',
];
const STEALTH_COLORS = [
  'var(--player-s-lime)','var(--player-s-cyan)','var(--player-s-purple)','var(--player-s-yellow)',
  'var(--player-s-pink)','var(--player-s-orange)','var(--player-s-aqua)','var(--player-s-red)',
];

const DEFAULT_NAMES = ['Avery','Blake','Cory','Dana','Eli','Finn','Gray','Harper','Indy','Jules'];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// Assign roles + words for a new round
function assignRoles(players, category, imposterCount, stealth) {
  const pool = WORDS[category] || WORDS['Animals'];
  const secret = pick(pool);
  let decoy = secret;
  while (decoy === secret) decoy = pick(pool); // distinct decoy word
  const idxs = players.map((_, i) => i);
  // shuffle
  for (let i = idxs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idxs[i], idxs[j]] = [idxs[j], idxs[i]]; }
  const imposterSet = new Set(idxs.slice(0, imposterCount));
  return {
    secret, decoy,
    players: players.map((p, i) => ({ ...p, isImposter: imposterSet.has(i), isEliminated: false })),
  };
}

Object.assign(window, { WORDS, PLAYER_COLORS, STEALTH_COLORS, DEFAULT_NAMES, pick, assignRoles });
