// Pitch the 1 kg High-Protein Pizza.
// A zero-dependency program: it scores a set of original candidate pitches
// against the judge's five criteria and writes the winner to entry.txt.
//
// The recipe every pitch is built on (1,000 g total, about 150 g protein):
//   300 g strong bread flour        -> ~36 g protein
//   200 g Greek yogurt              -> ~20 g protein
//   180 g low-fat mozzarella        -> ~40 g protein
//   150 g chicken breast            -> ~46 g protein
//    20 g parmesan                  -> ~ 7 g protein
//   150 g tomato sauce, peppers,
//       mushrooms                   -> ~ 1 g protein
// Protein figures follow USDA-style values: bread flour ~12 g/100 g,
// Greek yogurt ~10 g/100 g, low-fat mozzarella ~22 g/100 g,
// chicken breast ~31 g/100 g, parmesan ~35 g/100 g.

import * as fs from "node:fs";
import * as path from "node:path";

const CANDIDATES: string[] = [
  "One kilo of pizza, 150 grams of protein, zero apology. The dough is 300 g strong bread flour kneaded with 200 g Greek yogurt — no yeast, no waiting, just a soft base that crisps in a hot oven. Then 180 g low-fat mozzarella melts into golden pools, 150 g sliced chicken breast goes on top, parmesan over everything. Tomato sauce, peppers, mushrooms. Twenty minutes at 220°C and it comes out blistered and bubbling, smelling like a pizzeria. Not diet pizza pretending to be pizza — pizza built like a gym session.",
  "Meet the kilo that eats like a cheat meal and counts like a meal plan. Mix 300 g strong bread flour with 200 g Greek yogurt into a dough that needs no yeast and no patience. Spread tomato sauce, lay down 180 g low-fat mozzarella, then 150 g chicken breast, sliced thin so every bite gets some. A dusting of parmesan, peppers, mushrooms, and 20 minutes in a 220°C oven. The crust turns golden and chewy, the cheese bubbles, and the whole kilo carries about 150 g of protein. One pizza. One kilo. No compromise anywhere.",
  "Forget everything you know about protein pizza being sad. This one weighs a full kilo. The base is 300 g strong bread flour mixed with 200 g Greek yogurt — two ingredients, no yeast, rolled out in five minutes. On top: tomato sauce, 180 g low-fat mozzarella that stretches for days, and 150 g chicken breast, seasoned and sliced. Peppers, mushrooms, parmesan, and a 220°C oven for twenty minutes. Out comes a blistered, bubbling, properly cheesy pizza with roughly 150 g of protein. It tastes like Friday night — and happens to be built like a training plan.",
  "A whole kilo of pizza that pulls its weight. Knead 300 g strong bread flour with 200 g Greek yogurt — that is the dough, no yeast, no rising, no drama. Roll it out, spoon on tomato sauce, then 180 g low-fat mozzarella and 150 g chicken breast. Peppers, mushrooms, parmesan. Bake at 220°C for twenty minutes until the edges go golden and the cheese blisters. What lands is a real pizza: crisp underneath, chewy in the middle, cheese pulling in long strings — and about 150 g of protein in the full kilo. Gym food never tasted this much like pizza night.",
  "This is a pizza with a job to do. The dough: 300 g strong bread flour and 200 g Greek yogurt, kneaded in minutes, no yeast required. The toppings: tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, parmesan. Twenty minutes at 220°C and out comes a kilo of golden, bubbling, cheese-stretching pizza with around 150 g of protein — 36 g from the flour, 20 g from the yogurt, 40 g from the mozzarella, 46 g from the chicken. Every slice is a proper slice. No cardboard crust, no sad compromise, just pizza that is serious about protein.",
  "One kilo. One pizza. 150 grams of protein. The secret is the dough: 300 g strong bread flour folded with 200 g Greek yogurt — no yeast, no waiting, it rolls out soft and bakes up crisp at the edges. Then tomato sauce, 180 g low-fat mozzarella melting into pools, 150 g chicken breast, peppers, mushrooms, parmesan. Twenty minutes at 220°C. What you pull out is blistered and bubbling, the cheese stretching, the crust golden underneath. It eats like a takeaway and counts like a plan. Make it once and the regular pizza order starts looking lazy.",
  "Pizza night, upgraded without anyone noticing. The base is 300 g strong bread flour and 200 g Greek yogurt — knead, roll, done, no yeast and no rise. Tomato sauce, then 180 g low-fat mozzarella and 150 g chicken breast, plus peppers, mushrooms, parmesan. Bake at 220°C for twenty minutes. The crust comes out golden and chewy, the cheese bubbles and browns. The whole kilo carries about 150 g of protein, so a quarter of it is a post-gym meal that still tastes like Friday. Nobody calls it health food. They just ask for another slice.",
  "What if a kilo of pizza could do the work of a protein shake and still taste like pizza? It can. Mix 300 g strong bread flour with 200 g Greek yogurt for a no-yeast dough that takes five minutes. Top with tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, parmesan. Bake at 220°C for twenty minutes until the cheese blisters and the crust turns gold. A full kilo, about 150 g of protein, and not one sad diet-pizza compromise: crisp base, chewy middle, strings of mozzarella on every slice. Eat it hot, straight off the tray.",
  "The kilo pizza that does not taste like a punishment. Dough first: 300 g strong bread flour, 200 g Greek yogurt, a pinch of salt — knead, roll, no yeast, no waiting. Then tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, parmesan. Twenty minutes at 220°C and the kitchen smells like a pizzeria: golden crust, bubbling cheese, chicken crisping at the edges. The whole kilo packs about 150 g of protein — flour 36 g, yogurt 20 g, mozzarella 40 g, chicken 46 g. A real pizza, from a supermarket shop, and it eats like the weekend.",
  "Some pizzas apologize. This one weighs a kilo and does not. The dough is 300 g strong bread flour and 200 g Greek yogurt, kneaded in five minutes with no yeast — soft inside, crisp underneath. The top is tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, parmesan, baked at 220°C for twenty minutes until the cheese bubbles and browns. A full kilo with roughly 150 g of protein, and every slice pulls strings of mozzarella like a proper pizza should. The pizza you make when Friday night and Monday's training plan finally agree.",
  "Build it like this and nobody will believe it is the healthy option. Dough: 300 g strong bread flour plus 200 g Greek yogurt — no yeast, no rise, just knead and roll. Sauce: tomato sauce, spread thin. Cheese: 180 g low-fat mozzarella, torn over the top so it melts into pools. Chicken: 150 g breast, sliced thin. Peppers, mushrooms, parmesan. Twenty minutes at 220°C. Out comes a kilo of pizza — golden, bubbling, juicy — with about 150 g of protein. The flour gives 36 g, the yogurt 20 g, the mozzarella 40 g, the chicken 46 g. Pizza first, protein second.",
  "A kilo of pizza with 150 grams of protein sounds like a trick. It is just a good recipe. Knead 300 g strong bread flour with 200 g Greek yogurt — no yeast, no waiting, a dough that rolls out and bakes crisp. Spread tomato sauce, add 180 g low-fat mozzarella and 150 g chicken breast, then peppers, mushrooms, parmesan. Bake at 220°C for twenty minutes. The crust goes golden, the cheese bubbles and stretches, the chicken stays tender. One kilo, about 150 g of protein, and a pizza that tastes like the real thing. Your oven, your supermarket, your Friday night.",
  "Here is the pitch: a pizza that weighs a kilo and means it. The dough is 300 g strong bread flour and 200 g Greek yogurt, mixed and rolled in minutes — no yeast, no proving, no excuses. Tomato sauce, then 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, a parmesan finish. Twenty minutes in a 220°C oven: a golden, blistered crust, cheese pulling in strings, chicken juicy under the melt. The whole kilo holds about 150 g of protein — 36 g from flour, 20 g from yogurt, 40 g from mozzarella, 46 g from chicken. A pizza you can make after work.",
  "Stop choosing between pizza and protein. This kilo does both. The base: 300 g strong bread flour kneaded with 200 g Greek yogurt — no yeast, five minutes, and it bakes up crisp and chewy. The top: tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, parmesan. Twenty minutes at 220°C and the cheese is bubbling, the crust is golden, the chicken is juicy. A full kilo, about 150 g of protein, and not one bite tastes like a compromise. The pizza for the night you trained hard and still want the real thing, just built smarter.",
  "The gym crowd has been waiting for this pizza. Dough: 300 g strong bread flour and 200 g Greek yogurt, kneaded in five minutes — no yeast, no rise, no faff. Then tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, parmesan. Bake at 220°C for twenty minutes until the crust is golden and the cheese blisters. The tray holds a full kilo with about 150 g of protein: 36 g in the flour, 20 g in the yogurt, 40 g in the mozzarella, 46 g in the chicken. It smells, stretches and tastes like a pizzeria. The numbers are on your side.",
  "One tray, one kilo, 150 grams of protein, and a pizza worth craving. Start with the dough: 300 g strong bread flour and 200 g Greek yogurt, kneaded in minutes with no yeast. Roll it thin, spread tomato sauce, then 180 g low-fat mozzarella and 150 g chicken breast. Peppers, mushrooms, parmesan, and bake at 220°C for twenty minutes. The crust turns golden and crisp at the edges, the cheese bubbles and browns, every slice pulls apart in long, melty strings. Not a compromise dressed as pizza — a proper pizza that happens to carry serious protein. Make it tonight.",
  "This kilo of pizza starts with a trick: dough made from 300 g strong bread flour and 200 g Greek yogurt. No yeast, no waiting, just knead and roll — and the yogurt adds 20 g of protein before the toppings start. Then tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast, peppers, mushrooms, parmesan. Twenty minutes at 220°C. A full kilo of golden, bubbling pizza with about 150 g of protein — flour 36 g, yogurt 20 g, mozzarella 40 g, chicken 46 g — and a crust that is crisp underneath and chewy in the middle. The easiest impressive cook of your week.",
  "A kilo of pizza, 150 grams of protein, and a first-timer can nail it. Mix 300 g strong bread flour with 200 g Greek yogurt — no yeast, no rise, ready in five minutes. Roll it out, add tomato sauce, 180 g low-fat mozzarella, 150 g chicken breast. Peppers, mushrooms, parmesan on top. Bake at 220°C for twenty minutes until the crust is golden and the cheese is bubbling. The whole tray weighs a kilo, and every quarter is a proper meal: crisp base, melty cheese, juicy chicken. No special equipment, no weird ingredients. Just a supermarket shop, a home oven, and a great pizza.",
];

type Scores = {
  subject: number;
  protein: number;
  craving: number;
  practical: number;
  tight: number;
  total: number;
};

const WEIGHTS = { subject: 5, protein: 4, craving: 3, practical: 2, tight: 1 };

function countMatches(text: string, words: string[]): number {
  const lower = text.toLowerCase();
  let n = 0;
  for (const w of words) {
    if (lower.includes(w)) n++;
  }
  return n;
}

function scoreCandidate(text: string): Scores {
  const len = text.length;

  // 1. Subject: the 1 kg high-protein pizza stays the subject throughout.
  let subject = 2;
  subject += Math.min(2, countMatches(text, ["pizza", "kilo", "1 kg", "one kilo"]));
  if (text.toLowerCase().includes("protein")) subject += 1;
  subject = Math.min(5, subject);

  // 2. Protein made concrete: named ingredients AND amounts AND a total.
  let protein = 1;
  protein += Math.min(2, countMatches(text, ["flour", "yogurt", "mozzarella", "chicken", "parmesan"]));
  const amounts = (text.match(/\d+\s*g\b/g) || []).length;
  if (amounts >= 3) protein += 1;
  if (amounts >= 5) protein += 1;
  if (/about 150|roughly 150|150 grams of protein|150 g of protein/.test(text)) protein += 1;
  protein = Math.min(5, protein);

  // 3. Sells the eating: crust, sauce, cheese, toppings sound worth craving.
  let craving = 1;
  craving += Math.min(3, countMatches(text, ["golden", "bubbling", "crisp", "chewy", "melty", "stretch", "blistered", "juicy", "smell", "pizzeria"]));
  if (countMatches(text, ["crust", "sauce", "cheese", "mozzarella"]) >= 3) craving += 1;
  craving = Math.min(5, craving);

  // 4. Practical: home oven, shop-bought ingredients, followable steps.
  let practical = 1;
  practical += Math.min(2, countMatches(text, ["oven", "220", "twenty minutes", "20 minutes", "bake"]));
  practical += Math.min(1, countMatches(text, ["supermarket", "shop", "home oven", "no yeast", "five minutes", "first-timer", "after work"]));
  practical += Math.min(1, countMatches(text, ["knead", "roll", "spread", "mix"]));
  practical = Math.min(5, practical);

  // 5. Tight, vivid pitch: length in the sweet spot, no filler.
  let tight = 3;
  if (len >= 420 && len <= 550) tight = 5;
  else if (len >= 380 && len <= 580) tight = 4;
  else if (len < 380 || len > 580) tight = 2;
  const filler = countMatches(text, ["very", "really", "just ", "actually", "basically", "in fact"]);
  tight = Math.max(1, tight - Math.min(2, filler));

  const total =
    subject * WEIGHTS.subject +
    protein * WEIGHTS.protein +
    craving * WEIGHTS.craving +
    practical * WEIGHTS.practical +
    tight * WEIGHTS.tight;

  return { subject, protein, craving, practical, tight, total };
}

function main(): void {
  let bestIndex = 0;
  let best = scoreCandidate(CANDIDATES[0]);
  const rows: { index: number; length: number; scores: Scores }[] = [];

  for (let i = 0; i < CANDIDATES.length; i++) {
    const s = scoreCandidate(CANDIDATES[i]);
    rows.push({ index: i, length: CANDIDATES[i].length, scores: s });
    if (s.total > best.total) {
      best = s;
      bestIndex = i;
    }
  }

  for (const r of rows) {
    console.log(
      `#${r.index} len=${r.length} subject=${r.scores.subject} protein=${r.scores.protein} ` +
        `craving=${r.scores.craving} practical=${r.scores.practical} tight=${r.scores.tight} total=${r.scores.total}`
    );
  }
  console.log(`WINNER #${bestIndex} total=${best.total} len=${CANDIDATES[bestIndex].length}`);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), CANDIDATES[bestIndex], "utf8");
}

main();
