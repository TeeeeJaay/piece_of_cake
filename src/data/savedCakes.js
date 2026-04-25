// Gemte og inspirationskager
export const savedCakes = [
  {
    id: "cake-1",
    name: "Rødbeder kage",
    template: "3-lag",
    image: "færdig kage.png",
    layers: [
      { recipe_id: "brownie", portions: 8 },
      { recipe_id: "vanilla-mousse", portions: 8 },
      { recipe_id: "raspberry-mousse", portions: 8 },
    ],
  },
  {
    id: "cake-2",
    name: "Mangoumousse kage",
    template: "mousse-2-lag",
    image: "Fyld kage skabelon med 2 opskrifter.png",
    layers: [
      { recipe_id: "cake-base", portions: 12 },
      { recipe_id: "vanilla-mousse", portions: 12 },
    ],
  },
  {
    id: "cake-3",
    name: "Guld chokolade og kaffe kage",
    template: "3-lag",
    image: "Fyld kage skabelon med alle opskrifter.png",
    layers: [
      { recipe_id: "brownie", portions: 10 },
      { recipe_id: "vanilla-mousse", portions: 10 },
      { recipe_id: "chocolate-mousse", portions: 10 },
    ],
  },
  {
    id: "cake-4",
    name: "Blåbær cheesecake",
    template: "cheesecake",
    image: "Cupcake.png",
    layers: [
      { recipe_id: "cake-base", portions: 8 },
      { recipe_id: "white-chocolate-mousse", portions: 8 },
    ],
  },
  {
    id: "cake-5",
    name: "Hindbær cheesecake",
    template: "cheesecake",
    image: "cupcake med fyld.png",
    layers: [
      { recipe_id: "brownie", portions: 8 },
      { recipe_id: "raspberry-mousse", portions: 8 },
    ],
  },
  {
    id: "cake-6",
    name: "Chokolade & jordbær tærte",
    template: "tarte",
    image: "Moussekage med 3 indlæg i forskellige størrelse.png",
    layers: [
      { recipe_id: "brownie", portions: 6 },
      { recipe_id: "chocolate-mousse", portions: 6 },
    ],
  },
  {
    id: "cake-7",
    name: "Citron & vanilje kage",
    template: "3-lag",
    image: "Lagkage med fyld og mousse.png",
    layers: [
      { recipe_id: "sponge-cake", portions: 8 },
      { recipe_id: "vanilla-mousse", portions: 8 },
    ],
  },
  {
    id: "cake-8",
    name: "Passion fruit kompot kage",
    template: "mousse-3-lag",
    image: "Fyld kage skabelon uden opskrifter.png",
    layers: [
      { recipe_id: "cake-base", portions: 12 },
      { recipe_id: "vanilla-mousse", portions: 12 },
      { recipe_id: "passion-compote", portions: 12 },
    ],
  },
];

export const getSavedCake = (id) => savedCakes.find((c) => c.id === id);
