import heroPizzaImg from '@/src/assets/images/hero_pizza_forno_1797938791876.jpg';
import diavolaImg from '@/src/assets/images/dish_diavola_1797938793834.jpg';
import antipastoImg from '@/src/assets/images/antipasto_adolfo_studio_1798021384723.jpg';
import spritzWineImg from '@/src/assets/images/dish_spritz_wine_1797938792920.jpg';

import type {
  AllergenInfo,
  MenuCategory,
  MenuItem,
  RestaurantConfig,
} from '@/src/types/menu';

export const HERO_IMAGE = heroPizzaImg;
export const DRINKS_IMAGE = spritzWineImg;

export const DEFAULT_RESTAURANT: RestaurantConfig = {
  name: 'Trattoria Pizzeria Da Adolfo',
  tagline: {
    it: 'Trattoria & Pizzeria',
    en: 'Traditional Trattoria & Pizzeria',
  },
  heroTitle: {
    it: 'Trattoria Pizzeria Da Adolfo.',
    en: 'Trattoria Pizzeria Da Adolfo.',
  },
  heroDescription: {
    it: 'Sfoglia il nostro menu online con pizze rosse e bianche in formato Normale e Maxi, antipasti della casa, bibite, vini e bar.',
    en: 'Browse our online menu featuring red and white pizzas in Regular and Maxi sizes, house starters, drinks, wines, and bar.',
  },
  address: 'Via Lucania',
  city: 'Corigliano-Rossano (CS)',
  phone: '+39 0983 191 0480',
  email: '',
  instagram: '@trattoria_pizzeriafogliaa',
  instagramUrl: 'https://www.instagram.com/trattoria_pizzeriafogliaa?cnvx=MXNoZG4zdTM2MXRzbw==',
  facebook: 'Trattoria Pizzeria di Adolfo',
  facebookUrl: 'https://www.facebook.com/share/1Cgc7pbtTp/?mibextid=wwXIfr',
  copertoPrice: 1.0,
  extrasFromPrice: 1.0,
  serviceNote: {
    it: 'Coperto €1,00 · Aggiunte da €1,00. Per allergie o intolleranze chiedi sempre al personale di sala.',
    en: 'Cover charge €1.00 · Extra toppings from €1.00. Please inform our staff about any allergies or intolerances.',
  },
  openingHours: [
    {
      days: { it: 'Pranzo e Cena', en: 'Lunch & Dinner' },
      hours: 'Da personalizzare',
    },
  ],
};

export const ALLERGENS: AllergenInfo[] = [
  {
    id: 1,
    name: { it: 'Glutine', en: 'Gluten' },
    detail: {
      it: 'Cereali contenenti glutine (grano, farro, orzo)',
      en: 'Cereals containing gluten (wheat, spelt, barley)',
    },
  },
  {
    id: 2,
    name: { it: 'Crostacei', en: 'Crustaceans' },
    detail: {
      it: 'Gamberi, granchi, scampi e prodotti derivati',
      en: 'Prawns, crabs, scampi and derived products',
    },
  },
  {
    id: 3,
    name: { it: 'Uova', en: 'Eggs' },
    detail: {
      it: 'Uova e prodotti a base di uova',
      en: 'Eggs and egg products',
    },
  },
  {
    id: 4,
    name: { it: 'Pesce', en: 'Fish' },
    detail: {
      it: 'Pesce e prodotti a base di pesce (acciughe, tonno)',
      en: 'Fish and fish products (anchovies, tuna)',
    },
  },
  {
    id: 5,
    name: { it: 'Arachidi', en: 'Peanuts' },
    detail: {
      it: 'Arachidi e prodotti derivati',
      en: 'Peanuts and peanut products',
    },
  },
  {
    id: 6,
    name: { it: 'Soia', en: 'Soy' },
    detail: {
      it: 'Soia e prodotti a base di soia',
      en: 'Soybeans and soy products',
    },
  },
  {
    id: 7,
    name: { it: 'Latte', en: 'Milk' },
    detail: {
      it: 'Latte e latticini incluso lattosio',
      en: 'Milk and dairy including lactose',
    },
  },
  {
    id: 8,
    name: { it: 'Frutta a guscio', en: 'Tree nuts' },
    detail: {
      it: 'Noci, pistacchi, mandorle, nocciole',
      en: 'Walnuts, pistachios, almonds, hazelnuts',
    },
  },
  {
    id: 9,
    name: { it: 'Sedano', en: 'Celery' },
    detail: {
      it: 'Sedano e prodotti a base di sedano',
      en: 'Celery and celery products',
    },
  },
  {
    id: 10,
    name: { it: 'Senape', en: 'Mustard' },
    detail: {
      it: 'Senape e salse derivate',
      en: 'Mustard and mustard sauces',
    },
  },
  {
    id: 11,
    name: { it: 'Sesamo', en: 'Sesame' },
    detail: {
      it: 'Semi di sesamo e prodotti derivati',
      en: 'Sesame seeds and derived products',
    },
  },
  {
    id: 12,
    name: { it: 'Solfiti', en: 'Sulphites' },
    detail: {
      it: 'Anidride solforosa e solfiti (presenti nei vini)',
      en: 'Sulphur dioxide and sulphites (present in wine)',
    },
  },
  {
    id: 13,
    name: { it: 'Lupini', en: 'Lupin' },
    detail: {
      it: 'Lupini e farine derivate',
      en: 'Lupin and lupin flour',
    },
  },
  {
    id: 14,
    name: { it: 'Molluschi', en: 'Molluscs' },
    detail: {
      it: 'Cozze, vongole, calamari e derivati',
      en: 'Mussels, clams, squid and derivatives',
    },
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'antipasti',
    label: { it: 'Antipasti', en: 'Starters' },
    subtitle: {
      it: 'Disponibili per iniziare il pasto',
      en: 'Available to start your meal',
    },
  },
  {
    id: 'pizze-rosse',
    label: { it: 'Pizze Rosse', en: 'Red Pizzas' },
    subtitle: {
      it: 'Base pomodoro · Disponibili in formato Normale e Maxi',
      en: 'Tomato base · Available in Regular and Maxi sizes',
    },
    hasDualPrice: true,
  },
  {
    id: 'pizze-bianche',
    label: { it: 'Pizze Bianche', en: 'White Pizzas' },
    subtitle: {
      it: 'Specialità e pizze bianche · Disponibili in formato Normale e Maxi',
      en: 'House specialties and white pizzas · Regular and Maxi sizes',
    },
    hasDualPrice: true,
  },
  {
    id: 'bibite',
    label: { it: 'Bibite', en: 'Drinks & Beer' },
    subtitle: {
      it: 'Acqua, bevande analcoliche e birre in bottiglia',
      en: 'Water, soft drinks, and bottled beers',
    },
  },
  {
    id: 'vini',
    label: { it: 'Vini', en: 'Wines' },
    subtitle: {
      it: 'Bottiglie da 75 cl',
      en: '75 cl bottles',
    },
  },
  {
    id: 'bar',
    label: { it: 'Bar', en: 'Bar' },
    subtitle: {
      it: 'Per concludere il pasto',
      en: 'To finish your meal',
    },
  },
];

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // ANTIPASTI (solo i 2 richiesti dall'utente)
  {
    id: 'antipasto-della-casa',
    categoryId: 'antipasti',
    name: { it: 'Antipasto della casa', en: 'House starter platter' },
    description: {
      it: 'Anche di sera su richiesta.',
      en: 'Also available in the evening on request.',
    },
    price: 10,
    image: antipastoImg,
    featured: true,
    signature: true,
    allergens: [1, 7],
  },
  {
    id: 'focaccia-calda',
    categoryId: 'antipasti',
    name: { it: 'Focaccia calda', en: 'Warm focaccia' },
    description: {
      it: 'Olio, sale e origano.',
      en: 'Olive oil, sea salt, and oregano.',
    },
    price: 2,
    dietary: ['vegetariano', 'vegano'],
    allergens: [1],
  },

  // PIZZE ROSSE (15 voci esatte dalla foto)
  {
    id: 'marinara',
    categoryId: 'pizze-rosse',
    name: { it: 'Marinara', en: 'Marinara' },
    description: {
      it: 'Pomodoro, olio, aglio, origano.',
      en: 'Tomato, olive oil, garlic, oregano.',
    },
    price: 4,
    priceMaxi: 8,
    dietary: ['vegetariano', 'vegano'],
    allergens: [1],
  },
  {
    id: 'margherita',
    categoryId: 'pizze-rosse',
    name: { it: 'Margherita', en: 'Margherita' },
    description: {
      it: 'Pomodoro, mozzarella, basilico.',
      en: 'Tomato, mozzarella, fresh basil.',
    },
    price: 4,
    priceMaxi: 9,
    image: heroPizzaImg,
    featured: true,
    dietary: ['vegetariano'],
    allergens: [1, 7],
  },
  {
    id: 'diavola',
    categoryId: 'pizze-rosse',
    name: { it: 'Diavola', en: 'Diavola' },
    description: {
      it: 'Pomodoro, mozzarella, spianata piccante.',
      en: 'Tomato, mozzarella, spicy Calabrian salami.',
    },
    price: 6,
    priceMaxi: 10,
    image: diavolaImg,
    featured: true,
    dietary: ['piccante'],
    allergens: [1, 7],
  },
  {
    id: 'piccante',
    categoryId: 'pizze-rosse',
    name: { it: 'Piccante', en: 'Piccante (Extra Spicy)' },
    description: {
      it: 'Pomodoro, mozzarella, spianata piccante, stracciatella, olio piccante.',
      en: 'Tomato, mozzarella, spicy salami, creamy stracciatella, chili oil.',
    },
    price: 6,
    priceMaxi: 12,
    dietary: ['piccante'],
    allergens: [1, 7],
  },
  {
    id: '4-stagioni',
    categoryId: 'pizze-rosse',
    name: { it: '4 Stagioni', en: 'Four Seasons' },
    description: {
      it: 'Pomodoro, mozzarella, funghi, carciofi, cotto, olive.',
      en: 'Tomato, mozzarella, mushrooms, artichokes, cooked ham, olives.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 7],
  },
  {
    id: 'napoli',
    categoryId: 'pizze-rosse',
    name: { it: 'Napoli', en: 'Napoli' },
    description: {
      it: 'Pomodoro, mozzarella, capperi, acciughe, olive.',
      en: 'Tomato, mozzarella, capers, anchovies, olives.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 4, 7],
  },
  {
    id: 'capricciosa',
    categoryId: 'pizze-rosse',
    name: { it: 'Capricciosa', en: 'Capricciosa' },
    description: {
      it: 'Pomodoro, mozzarella, funghi, olive, carciofi, cotto, acciughe.',
      en: 'Tomato, mozzarella, mushrooms, olives, artichokes, cooked ham, anchovies.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 4, 7],
  },
  {
    id: 'tonno-e-cipolla',
    categoryId: 'pizze-rosse',
    name: { it: 'Tonno e Cipolla', en: 'Tuna & Onion' },
    description: {
      it: 'Pomodoro, mozzarella, tonno, cipolla.',
      en: 'Tomato, mozzarella, tuna, onion.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 4, 7],
  },
  {
    id: 'wrustel-e-patatine',
    categoryId: 'pizze-rosse',
    name: { it: 'Wrustel e Patatine', en: 'Würstel & Fries' },
    description: {
      it: 'Pomodoro, mozzarella, wurstel, patatine.',
      en: 'Tomato, mozzarella, würstel sausage, French fries.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 7],
  },
  {
    id: 'italiana',
    categoryId: 'pizze-rosse',
    name: { it: 'Italiana', en: 'Italiana' },
    description: {
      it: 'Mozzarella, rucola, pomodorini, crudo, grana.',
      en: 'Mozzarella, rocket, cherry tomatoes, cured ham, Grana cheese.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 7],
  },
  {
    id: 'frutti-di-mare',
    categoryId: 'pizze-rosse',
    name: { it: 'Frutti di Mare', en: 'Seafood' },
    description: {
      it: 'Pomodoro, mix di pesce.',
      en: 'Tomato, mixed seafood.',
    },
    price: 8,
    priceMaxi: 15,
    allergens: [1, 2, 4, 14],
  },
  {
    id: 'adolfo',
    categoryId: 'pizze-rosse',
    name: { it: 'Adolfo', en: 'Adolfo (House Special)' },
    description: {
      it: 'Pomodoro, mozzarella, crema di zucca, salsiccia stagionata, olive taggiasche, tonno.',
      en: 'Tomato, mozzarella, pumpkin cream, cured sausage, Taggiasca olives, tuna.',
    },
    price: 6,
    priceMaxi: 12,
    signature: true,
    allergens: [1, 4, 7],
  },
  {
    id: 'bufala',
    categoryId: 'pizze-rosse',
    name: { it: 'Bufala', en: 'Buffalo Mozzarella' },
    description: {
      it: 'Pomodoro, mozzarella, bufala, basilico.',
      en: 'Tomato, mozzarella, buffalo mozzarella, fresh basil.',
    },
    price: 7,
    priceMaxi: 14,
    dietary: ['vegetariano'],
    allergens: [1, 7],
  },
  {
    id: 'parmigiana',
    categoryId: 'pizze-rosse',
    name: { it: 'Parmigiana', en: 'Eggplant Parmigiana' },
    description: {
      it: 'Pomodoro, mozzarella, melanzane, grana padano grattugiato.',
      en: 'Tomato, mozzarella, eggplant, grated Grana Padano.',
    },
    price: 6,
    priceMaxi: 12,
    dietary: ['vegetariano'],
    allergens: [1, 7],
  },
  {
    id: 'calzone',
    categoryId: 'pizze-rosse',
    name: { it: 'Calzone', en: 'Calzone' },
    description: {
      it: 'Pomodoro, mozzarella, cotto, funghi. (Solo formato Normale)',
      en: 'Folded pizza with tomato, mozzarella, cooked ham, mushrooms. (Regular only)',
    },
    price: 6,
    allergens: [1, 7],
  },

  // PIZZE BIANCHE (11 voci esatte dalla foto)
  {
    id: 'bomba-frenk',
    categoryId: 'pizze-bianche',
    name: { it: 'Bomba Frenk', en: 'Bomba Frenk' },
    description: {
      it: 'Mozzarella, nduja, patate, olive.',
      en: 'Mozzarella, spicy Calabrian ‘nduja, potatoes, olives.',
    },
    price: 6,
    priceMaxi: 12,
    dietary: ['piccante'],
    allergens: [1, 7],
  },
  {
    id: 'pistacchiosa',
    categoryId: 'pizze-bianche',
    name: { it: 'Pistacchiosa', en: 'Pistacchiosa' },
    description: {
      it: 'Mozzarella, mortadella, granella di pistacchio.',
      en: 'Mozzarella, mortadella, crushed pistachio.',
    },
    price: 6,
    priceMaxi: 12,
    signature: true,
    allergens: [1, 7, 8],
  },
  {
    id: 'delicata',
    categoryId: 'pizze-bianche',
    name: { it: 'Delicata', en: 'Delicata' },
    description: {
      it: 'Mozzarella, rucola, bresaola, pomodorini, grana.',
      en: 'Mozzarella, rocket, bresaola beef, cherry tomatoes, Grana cheese.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 7],
  },
  {
    id: 'vegetariana',
    categoryId: 'pizze-bianche',
    name: { it: 'Vegetariana', en: 'Vegetarian' },
    description: {
      it: 'Mozzarella, mix di verdure grigliate.',
      en: 'Mozzarella, mixed grilled vegetables.',
    },
    price: 6,
    priceMaxi: 12,
    dietary: ['vegetariano'],
    allergens: [1, 7],
  },
  {
    id: 'friarielli',
    categoryId: 'pizze-bianche',
    name: { it: 'Friarielli', en: 'Friarielli' },
    description: {
      it: 'Mozzarella, cime di rape piccanti.',
      en: 'Mozzarella, spicy sautéed broccoli rabe.',
    },
    price: 6,
    priceMaxi: 12,
    dietary: ['vegetariano', 'piccante'],
    allergens: [1, 7],
  },
  {
    id: 'tirolese',
    categoryId: 'pizze-bianche',
    name: { it: 'Tirolese', en: 'Tyrolean' },
    description: {
      it: 'Mozzarella, salsiccia fresca, porcini, fontina metà cottura.',
      en: 'Mozzarella, fresh sausage, porcini mushrooms, Fontina cheese.',
    },
    price: 6,
    priceMaxi: 12,
    allergens: [1, 7],
  },
  {
    id: 'pizza-stella',
    categoryId: 'pizze-bianche',
    name: { it: 'Pizza Stella', en: 'Pizza Stella' },
    description: {
      it: 'Bordo ripieno di crema di noci, porcini, rucola, grana.',
      en: 'Walnut cream stuffed crust, porcini mushrooms, rocket, Grana cheese.',
    },
    price: 7,
    priceMaxi: 14,
    dietary: ['vegetariano'],
    allergens: [1, 7, 8],
  },
  {
    id: 'angelo',
    categoryId: 'pizze-bianche',
    name: { it: 'Angelo', en: 'Angelo' },
    description: {
      it: 'Pomodoro, mozzarella, salsiccia fresca, peperoni, tonno, capperi, olive taggiasche.',
      en: 'Tomato, mozzarella, fresh sausage, peppers, tuna, capers, Taggiasca olives.',
    },
    price: 7,
    priceMaxi: 14,
    allergens: [1, 4, 7],
  },
  {
    id: 'pizza-fagotto',
    categoryId: 'pizze-bianche',
    name: { it: 'Pizza Fagotto', en: 'Pizza Fagotto' },
    description: {
      it: 'Crosta di grana, rucola, speck, stracciatella, granella di pistacchio.',
      en: 'Grana cheese crust, rocket, speck, creamy stracciatella, crushed pistachio.',
    },
    price: 7,
    priceMaxi: 14,
    allergens: [1, 7, 8],
  },
  {
    id: '4-formaggi',
    categoryId: 'pizze-bianche',
    name: { it: '4 Formaggi', en: 'Four Cheese' },
    description: {
      it: 'Mozzarella, camoscio d’oro, emmental, grana in uscita.',
      en: 'Mozzarella, Camoscio d’Oro, Emmental, Grana shavings after baking.',
    },
    price: 6,
    priceMaxi: 12,
    dietary: ['vegetariano'],
    allergens: [1, 7],
  },
  {
    id: 'drone',
    categoryId: 'pizze-bianche',
    name: { it: 'Drone', en: 'Drone' },
    description: {
      it: 'Bordo ripieno di Philadelphia, salsiccia stagionata, camoscio d’oro, rucola in uscita, scaglie di grana.',
      en: 'Cream cheese stuffed crust, cured sausage, Camoscio d’Oro, fresh rocket, Grana shavings.',
    },
    price: 8,
    priceMaxi: 16,
    signature: true,
    allergens: [1, 7],
  },

  // BIBITE (11 voci esatte dalla foto)
  {
    id: 'acqua-1l',
    categoryId: 'bibite',
    name: { it: 'Acqua', en: 'Water' },
    description: { it: 'Naturale o frizzante.', en: 'Still or sparkling.' },
    unit: 'LT 1',
    price: 2,
    dietary: ['vegetariano', 'vegano'],
  },
  {
    id: 'coca-cola-33',
    categoryId: 'bibite',
    name: { it: 'Coca Cola', en: 'Coca-Cola' },
    description: { it: 'In lattina o bottiglia.', en: 'Can or small bottle.' },
    unit: 'CL 33',
    price: 2,
    dietary: ['vegetariano', 'vegano'],
  },
  {
    id: 'fanta-33',
    categoryId: 'bibite',
    name: { it: 'Fanta', en: 'Fanta' },
    description: { it: 'Aranciata in lattina.', en: 'Orange soda can.' },
    unit: 'CL 33',
    price: 2,
    dietary: ['vegetariano', 'vegano'],
  },
  {
    id: 'birra-becks-33',
    categoryId: 'bibite',
    name: { it: "Birra Beck's", en: "Beck's Beer" },
    description: { it: 'Bottiglia.', en: 'Bottle.' },
    unit: 'CL 33',
    price: 2.5,
    dietary: ['vegetariano', 'vegano'],
    allergens: [1],
  },
  {
    id: 'birra-heineken-33',
    categoryId: 'bibite',
    name: { it: 'Birra Heineken', en: 'Heineken Beer' },
    description: { it: 'Bottiglia.', en: 'Bottle.' },
    unit: 'CL 33',
    price: 2.5,
    dietary: ['vegetariano', 'vegano'],
    allergens: [1],
  },
  {
    id: 'birra-nastro-66',
    categoryId: 'bibite',
    name: { it: 'Birra Nastro Azzurro', en: 'Nastro Azzurro Beer' },
    description: { it: 'Bottiglia grande.', en: 'Large bottle.' },
    unit: 'CL 66',
    price: 4,
    dietary: ['vegetariano', 'vegano'],
    allergens: [1],
  },
  {
    id: 'birra-tuborg-66',
    categoryId: 'bibite',
    name: { it: 'Birra Tuborg', en: 'Tuborg Beer' },
    description: { it: 'Bottiglia grande.', en: 'Large bottle.' },
    unit: 'CL 66',
    price: 4,
    dietary: ['vegetariano', 'vegano'],
    allergens: [1],
  },
  {
    id: 'birra-messina-50',
    categoryId: 'bibite',
    name: { it: 'Birra Messina', en: 'Messina Beer' },
    description: { it: 'Bottiglia.', en: 'Bottle.' },
    unit: 'CL 50',
    price: 4,
    dietary: ['vegetariano', 'vegano'],
    allergens: [1],
  },
  {
    id: 'coca-cola-1l',
    categoryId: 'bibite',
    name: { it: 'Coca Cola', en: 'Coca-Cola' },
    description: { it: 'Bottiglia da tavola.', en: 'Table bottle.' },
    unit: 'LT 1',
    price: 3,
    dietary: ['vegetariano', 'vegano'],
  },

  // VINI (3 voci esatte dalla foto)
  {
    id: 'madre-goccia-bianco',
    categoryId: 'vini',
    name: { it: 'Madre Goccia Bianco', en: 'Madre Goccia White' },
    description: { it: 'Vino bianco in bottiglia.', en: 'Bottled white wine.' },
    unit: 'CL 75',
    price: 18,
    image: spritzWineImg,
    dietary: ['vegetariano', 'vegano'],
    allergens: [12],
  },
  {
    id: 'principe-spinelli-rosso',
    categoryId: 'vini',
    name: { it: 'Principe Spinelli Rosso', en: 'Principe Spinelli Red' },
    description: { it: 'Vino rosso in bottiglia.', en: 'Bottled red wine.' },
    unit: 'CL 75',
    price: 20,
    dietary: ['vegetariano', 'vegano'],
    allergens: [12],
  },
  {
    id: 'lumare-rosato',
    categoryId: 'vini',
    name: { it: 'Lumare Rosato', en: 'Lumare Rosé' },
    description: { it: 'Vino rosato in bottiglia.', en: 'Bottled rosé wine.' },
    unit: 'CL 75',
    price: 18,
    dietary: ['vegetariano', 'vegano'],
    allergens: [12],
  },

  // BAR (2 voci esatte dalla foto)
  {
    id: 'caffe',
    categoryId: 'bar',
    name: { it: 'Caffè', en: 'Espresso Coffee' },
    description: { it: 'Espresso al bar o al tavolo.', en: 'Italian espresso.' },
    price: 1,
    dietary: ['vegetariano', 'vegano'],
  },
  {
    id: 'amari',
    categoryId: 'bar',
    name: { it: 'Amari', en: 'Digestifs / Amari' },
    description: { it: 'Selezione di amari italiani.', en: 'Selection of Italian digestifs.' },
    price: 3,
    dietary: ['vegetariano', 'vegano'],
  },
];

export const DIETARY_LABELS = {
  vegetariano: { it: 'Vegetariano', en: 'Vegetarian' },
  vegano: { it: 'Vegano', en: 'Vegan' },
  piccante: { it: 'Piccante', en: 'Spicy' },
} as const;
