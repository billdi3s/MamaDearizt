import { Drink } from "@/types";

/**
 * Seed Drink Bible. Freeform fields — written how a bartender would
 * actually scribble them on an index card.
 */
export const MOCK_DRINKS: Drink[] = [
  {
    id: "dr-1",
    name: "Paper Plane",
    ingredients:
      "3/4 oz bourbon, 3/4 oz Aperol, 3/4 oz Amaro Nonino, 3/4 oz fresh lemon",
    structure: "Shake hard w/ ice, double strain into a coupe. No ice in glass.",
    garnish: "None. Keep it clean.",
  },
  {
    id: "dr-2",
    name: "House Margarita",
    ingredients:
      "2 oz blanco tequila (the good one — not the well), 1 oz lime, 3/4 oz orange curaçao, tiny bar spoon of agave",
    structure: "Shake, strain over fresh pebble ice in a rocks glass, salt half the rim.",
    garnish: "Lime wheel. Thick cut.",
  },
  {
    id: "dr-3",
    name: "Ranch Water",
    ingredients: "2 oz blanco tequila, 1/2 oz lime, topo chico to fill",
    structure: "Build in the bottle if they want it rowdy, otherwise a tall glass over ice.",
    garnish: "Lime wedge on the rim.",
  },
  {
    id: "dr-4",
    name: "Old Fashioned",
    ingredients: "2 oz bourbon or rye, 1 sugar cube, 3 dashes Angostura, splash of water",
    structure:
      "Muddle sugar + bitters + water in the glass, add spirit, one big rock, stir 20 seconds.",
    garnish: "Expressed orange peel. Drop it in.",
  },
];
