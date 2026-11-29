window.TE = window.TE || {};

TE.TEAM = [
  { name: "Omar Mohammed", id: "u24109400" },
  { name: "Mohammed Humaid", id: "u24105896" },
  { name: "Hamad Yousef", id: "u24107309" }
];

TE.REGIONS = ["Asia", "Europe", "Middle East", "Africa"];
TE.BUDGETS = ["budget", "mid", "luxury"];
TE.STYLES = ["culture", "adventure", "relax", "food", "city"];

TE.DESTINATIONS = [
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    region: "Asia",
    budget: "mid",
    styles: ["culture", "food", "city"],
    tagline: "Neon nights, quiet shrines, and endless noodles.",
    blurb: "Japan’s capital blends ultra-modern skyline energy with timeless temples, neighbourhood cafés, and world-class cuisine.",
    image: "assets/images/tokyo.jpg",
    imageCredit: "Unsplash — Tokyo skyline",
    dailyCostAED: 420,
    bestMonths: "Mar–May, Sep–Nov",
    highlights: ["Shibuya Crossing", "Senso-ji Temple", "Tsukiji Outer Market", "TeamLab Planets"],
    trivia: {
      q: "What does the Japanese phrase “Itadakimasu” mean before a meal?",
      options: ["Thank you for the food", "Good morning", "Let’s go", "Cheers"],
      answer: 0
    }
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    budget: "budget",
    styles: ["relax", "adventure", "culture"],
    tagline: "Rice terraces, surf breaks, and temple calm.",
    blurb: "Bali offers jungle waterfalls, beach sunsets, and spiritual village life — ideal for slow travel on a friendly budget.",
    image: "assets/images/bali.jpg",
    imageCredit: "Unsplash — Bali rice terraces",
    dailyCostAED: 220,
    bestMonths: "Apr–Oct",
    highlights: ["Tegallalang Rice Terraces", "Uluwatu Temple", "Nusa Penida", "Ubud Monkey Forest"],
    trivia: {
      q: "Bali is known as the “Island of the ___”.",
      options: ["Gods", "Dragons", "Suns", "Winds"],
      answer: 0
    }
  },
  {
    id: "istanbul",
    name: "Istanbul",
    country: "Türkiye",
    region: "Europe",
    budget: "mid",
    styles: ["culture", "food", "city"],
    tagline: "Where continents meet over tea and spice.",
    blurb: "Straddling Europe and Asia, Istanbul is a living museum of mosques, bazaars, Bosphorus ferries, and street food legends.",
    image: "assets/images/istanbul.jpg",
    imageCredit: "Unsplash — Istanbul Blue Mosque",
    dailyCostAED: 310,
    bestMonths: "Apr–Jun, Sep–Oct",
    highlights: ["Hagia Sophia", "Grand Bazaar", "Bosphorus Cruise", "Kadıköy Markets"],
    trivia: {
      q: "Istanbul uniquely sits on which two continents?",
      options: ["Europe and Asia", "Asia and Africa", "Europe and Africa", "Europe and America"],
      answer: 0
    }
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    region: "Europe",
    budget: "luxury",
    styles: ["culture", "food", "city"],
    tagline: "Cafés, galleries, and golden-hour boulevards.",
    blurb: "The City of Light rewards walkers: museums, patisseries, riverside promenades, and neighbourhoods with distinct personalities.",
    image: "assets/images/paris.jpg",
    imageCredit: "Unsplash — Eiffel Tower",
    dailyCostAED: 520,
    bestMonths: "Apr–Jun, Sep–Oct",
    highlights: ["Louvre Museum", "Montmartre", "Seine Cruise", "Le Marais"],
    trivia: {
      q: "The Louvre’s most famous painting is the ___.",
      options: ["Mona Lisa", "Starry Night", "Guernica", "The Scream"],
      answer: 0
    }
  },
  {
    id: "rome",
    name: "Rome",
    country: "Italy",
    region: "Europe",
    budget: "mid",
    styles: ["culture", "food"],
    tagline: "Ancient stones and perfect pasta.",
    blurb: "Rome layers empires into one walkable city — forums, fountains, gelato stops, and piazzas that invite you to linger.",
    image: "assets/images/rome.jpg",
    imageCredit: "Unsplash — Colosseum",
    dailyCostAED: 380,
    bestMonths: "Apr–Jun, Sep–Oct",
    highlights: ["Colosseum", "Vatican Museums", "Trastevere", "Trevi Fountain"],
    trivia: {
      q: "According to legend, Rome was founded by Romulus and ___?",
      options: ["Remus", "Caesar", "Nero", "Augustus"],
      answer: 0
    }
  },
  {
    id: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    region: "Africa",
    budget: "mid",
    styles: ["adventure", "relax", "food"],
    tagline: "Table Mountain meets Atlantic light.",
    blurb: "Dramatic peaks, beaches, vineyards, and a vibrant food scene make Cape Town a standout for outdoorsy city breaks.",
    image: "assets/images/cape-town.jpg",
    imageCredit: "Unsplash — Table Mountain",
    dailyCostAED: 300,
    bestMonths: "Oct–Apr",
    highlights: ["Table Mountain", "Cape Point", "Bo-Kaap", "Kirstenbosch Gardens"],
    trivia: {
      q: "Cape Town’s iconic flat-topped landmark is called ___ Mountain.",
      options: ["Table", "Lion", "Signal", "Devil"],
      answer: 0
    }
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    region: "Middle East",
    budget: "luxury",
    styles: ["city", "adventure", "relax"],
    tagline: "Desert dunes and futuristic skyline.",
    blurb: "Dubai pairs record-breaking architecture with desert adventures, world-class malls, beaches, and rich Emirati hospitality.",
    image: "assets/images/dubai.jpg",
    imageCredit: "Unsplash — Dubai Marina",
    dailyCostAED: 550,
    bestMonths: "Nov–Mar",
    highlights: ["Burj Khalifa", "Desert Safari", "Old Dubai Souks", "Museum of the Future"],
    trivia: {
      q: "The world’s tallest building, in Dubai, is the ___.",
      options: ["Burj Khalifa", "Shanghai Tower", "One World Trade Center", "Petronas Towers"],
      answer: 0
    }
  },
  {
    id: "interlaken",
    name: "Interlaken",
    country: "Switzerland",
    region: "Europe",
    budget: "luxury",
    styles: ["adventure", "relax"],
    tagline: "Alpine lakes and adrenaline between peaks.",
    blurb: "Nestled between Lake Thun and Lake Brienz, Interlaken is the launchpad for Jungfrau vistas, paragliding, and mountain trails.",
    image: "assets/images/interlaken.jpg",
    imageCredit: "Unsplash — Swiss Alps / Interlaken",
    dailyCostAED: 580,
    bestMonths: "Jun–Sep",
    highlights: ["Harder Kulm", "Jungfraujoch", "Paragliding", "Lake Brienz"],
    trivia: {
      q: "Interlaken sits between which two lakes?",
      options: ["Thun and Brienz", "Geneva and Zurich", "Como and Garda", "Constance and Maggiore"],
      answer: 0
    }
  }
];

TE.ACTIVITIES = [
  { id: "temple-walk", name: "Temple & shrine walk", category: "culture", durationHrs: 3, costAED: 0, destinations: ["tokyo", "bali", "istanbul"] },
  { id: "food-tour", name: "Street food tour", category: "food", durationHrs: 3, costAED: 180, destinations: ["tokyo", "bali", "istanbul", "rome", "cape-town", "dubai"] },
  { id: "museum-day", name: "Museum morning", category: "culture", durationHrs: 4, costAED: 90, destinations: ["paris", "rome", "tokyo", "dubai", "istanbul"] },
  { id: "cooking-class", name: "Local cooking class", category: "food", durationHrs: 3, costAED: 220, destinations: ["bali", "rome", "istanbul", "paris", "tokyo"] },
  { id: "city-bike", name: "City bike loop", category: "city", durationHrs: 2, costAED: 70, destinations: ["paris", "rome", "cape-town", "tokyo"] },
  { id: "sunset-cruise", name: "Sunset cruise", category: "relax", durationHrs: 2, costAED: 250, destinations: ["dubai", "istanbul", "cape-town", "bali"] },
  { id: "spa-half", name: "Spa afternoon", category: "relax", durationHrs: 3, costAED: 280, destinations: ["bali", "dubai", "paris", "interlaken"] },
  { id: "hike", name: "Scenic hike", category: "adventure", durationHrs: 5, costAED: 40, destinations: ["interlaken", "cape-town", "bali", "tokyo"] },
  { id: "paraglide", name: "Paragliding flight", category: "adventure", durationHrs: 2, costAED: 450, destinations: ["interlaken", "cape-town"] },
  { id: "desert-safari", name: "Desert safari", category: "adventure", durationHrs: 5, costAED: 320, destinations: ["dubai"] },
  { id: "market-hop", name: "Market hopping", category: "culture", durationHrs: 3, costAED: 50, destinations: ["istanbul", "rome", "bali", "cape-town", "dubai"] },
  { id: "photo-walk", name: "Golden-hour photo walk", category: "city", durationHrs: 2, costAED: 0, destinations: ["paris", "tokyo", "rome", "dubai", "interlaken", "cape-town"] },
  { id: "beach-day", name: "Beach day", category: "relax", durationHrs: 5, costAED: 30, destinations: ["bali", "cape-town", "dubai"] },
  { id: "vineyard", name: "Vineyard tasting", category: "food", durationHrs: 4, costAED: 260, destinations: ["cape-town", "paris"] },
  { id: "cable-car", name: "Mountain cable car", category: "adventure", durationHrs: 3, costAED: 200, destinations: ["interlaken", "cape-town"] }
];

TE.PACKING = {
  beach: ["Swimwear", "Reef-safe sunscreen", "Sandals", "Light cover-up", "Dry bag", "Sunglasses"],
  city: ["Comfortable walking shoes", "Day backpack", "Reusable bottle", "Power bank", "Light jacket", "Transit card / cash"],
  adventure: ["Trail shoes", "Rain shell", "First-aid kit", "Quick-dry layers", "Headlamp", "Reusable snacks"],
  culture: ["Modest outfit option", "Comfortable flats", "Small scarf", "Notebook", "Camera", "Hand sanitiser"]
};

TE.PERSONALITY_QUIZ = [
  {
    q: "Your ideal morning abroad starts with…",
    options: [
      { text: "A museum opening time", style: "culture" },
      { text: "A cliff-edge trail", style: "adventure" },
      { text: "Slow breakfast by the pool", style: "relax" },
      { text: "A bakery crawl", style: "food" }
    ]
  },
  {
    q: "Pick a souvenir mood:",
    options: [
      { text: "Handmade craft", style: "culture" },
      { text: "Outdoor gear patch", style: "adventure" },
      { text: "Scented oil or spa kit", style: "relax" },
      { text: "Spice blend or cookbook", style: "food" }
    ]
  },
  {
    q: "Evening energy level?",
    options: [
      { text: "Historic neighbourhood stroll", style: "culture" },
      { text: "Night viewpoint climb", style: "adventure" },
      { text: "Sunset lounge", style: "relax" },
      { text: "Night market tasting", style: "food" }
    ]
  },
  {
    q: "Travel playlist vibe:",
    options: [
      { text: "Local classical / heritage", style: "culture" },
      { text: "Upbeat indie for the road", style: "adventure" },
      { text: "Ambient chill", style: "relax" },
      { text: "Kitchen radio classics", style: "food" }
    ]
  }
];

TE.PERSONALITY_RESULTS = {
  culture: { title: "Heritage Wanderer", tip: "Prioritise museums, old towns, and guided stories.", matchStyles: ["culture", "city"] },
  adventure: { title: "Peak Chaser", tip: "Book one big outdoor thrill and protect recovery time.", matchStyles: ["adventure"] },
  relax: { title: "Horizon Softener", tip: "Build empty afternoons into every itinerary.", matchStyles: ["relax"] },
  food: { title: "Flavour Collector", tip: "Plan one tasting tour and leave room for spontaneous bites.", matchStyles: ["food", "city"] },
  city: { title: "Urban Navigator", tip: "Lean on transit passes and neighbourhood photo walks.", matchStyles: ["city", "culture"] }
};

TE.TRAVEL_QUIZ = [
  {
    q: "Before flying, you should check your passport validity against the destination’s entry rules.",
    options: ["True", "False"],
    answer: 0
  },
  {
    q: "Which practice best protects you from card fraud abroad?",
    options: ["Share PINs with hotel staff", "Use a travel-aware card and monitor alerts", "Carry only cash forever", "Post boarding passes publicly"],
    answer: 1
  },
  {
    q: "Tap water is safe to drink in every destination worldwide.",
    options: ["True", "False"],
    answer: 1
  },
  {
    q: "A solid packing habit is to…",
    options: ["Leave copies of documents at home/cloud", "Hide your passport in checked luggage only", "Skip travel insurance for short trips", "Ignore local emergency numbers"],
    answer: 0
  },
  {
    q: "When budgeting in AED estimates on this site, remember they are…",
    options: ["Live bank rates", "Guaranteed hotel quotes", "Illustrative student estimates", "Official government fares"],
    answer: 2
  }
];

TE.getDestination = function (id) {
  return TE.DESTINATIONS.find(function (d) { return d.id === id; });
};

TE.getActivity = function (id) {
  return TE.ACTIVITIES.find(function (a) { return a.id === id; });
};

TE.activitiesFor = function (destinationId) {
  return TE.ACTIVITIES.filter(function (a) {
    return a.destinations.indexOf(destinationId) !== -1;
  });
};
