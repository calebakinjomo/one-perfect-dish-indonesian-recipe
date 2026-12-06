import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Rawon — East Java's black beef soup (Surabaya). One dish, embedded as a
// constant so the program is fully deterministic and needs no network.
const RECIPE = `RAWON — East Java's Black Beef Soup, Surabaya. Serves 4.

700g beef shank, 3cm cubes; 2L water; 5 keluak nuts (60g flesh); 8 shallots; 4 garlic cloves; 4 candlenuts; 1 tsp coriander; 3cm turmeric, 3cm ginger; 2 lemongrass stalks and 3cm galangal, bruised; 4 kaffir lime and 2 salam leaves; 2 tbsp oil; 1 tsp salt; 1 tsp palm sugar. Serve with bean sprouts, salted egg, fried shallots, rice, sambal.

1. Simmer beef in water 1 hour on low, skimming, until nearly tender.
2. Blend keluak flesh, shallots, garlic, candlenuts, turmeric, ginger and coriander with some water into a thick dark paste.
3. Fry paste in oil on medium with lemongrass, galangal and leaves, 8 minutes, until dark and fragrant.
4. Stir paste into broth; simmer gently 1-1.5 hours until beef is spoon-tender; season with salt and palm sugar.
5. Ladle over rice with sprouts, salted egg, fried shallots and sambal.

Ink-black and nutty, the broth tastes of woodsmoke and spice; the beef melts against crisp sprouts and salty egg.
`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== RECIPE) {
  throw new Error("Written entry.txt does not match recipe");
}
