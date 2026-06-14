/* =========================================================================
   NoorishPlan recipe library
   -------------------------------------------------------------------------
   Every recipe is built around an LDL-cholesterol-friendly, Mediterranean /
   vegetarian-leaning template:
     • No pork, no shellfish/crustaceans anywhere.
     • No red meat (beef/lamb) — protein comes from fish, legumes, soy,
       poultry (occasional), eggs and modest yogurt/kefir.
     • Emphasis on soluble fiber (oats, beans, barley, lentils), unsaturated
       fats (olive oil, nuts, seeds, avocado), and omega-3 fish.
     • Cheese is kept minimal; cultured dairy (kefir/yogurt) used sparingly.

   Per-recipe fields:
     id, name, category(breakfast|lunch|dinner|snack), kcal, protein(g),
     type: 'veg' | 'fish' | 'poultry'   (used for vegetarian filtering)
     contains: subset of ['nuts','gluten','eggs','dairy','fish']
     ldlNote: short reason it supports heart health
     ingredients: [{ item, qty, unit, aisle }]   (quantities are per serving)
   ========================================================================= */

const RECIPES = [
  /* ----------------------------- BREAKFAST ----------------------------- */
  {
    id: 'b_oats_berry', name: 'Overnight oats with berries & walnuts',
    category: 'breakfast', kcal: 340, protein: 12, type: 'veg',
    contains: ['nuts', 'gluten', 'dairy'],
    ldlNote: 'Oat beta-glucan + walnuts are proven to lower LDL.',
    ingredients: [
      { item: 'Rolled oats', qty: 50, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Kefir', qty: 150, unit: 'ml', aisle: 'Dairy & alternatives' },
      { item: 'Mixed berries', qty: 80, unit: 'g', aisle: 'Produce' },
      { item: 'Walnuts', qty: 15, unit: 'g', aisle: 'Nuts & seeds' },
      { item: 'Chia seeds', qty: 10, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },
  {
    id: 'b_oats_apple', name: 'Warm cinnamon-apple oatmeal',
    category: 'breakfast', kcal: 310, protein: 9, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Soluble fiber from oats and apple pectin.',
    ingredients: [
      { item: 'Rolled oats', qty: 50, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Apple', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Ground cinnamon', qty: 1, unit: 'tsp', aisle: 'Spices' },
      { item: 'Ground flaxseed', qty: 10, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },
  {
    id: 'b_avo_toast', name: 'Avocado & tomato on rye',
    category: 'breakfast', kcal: 330, protein: 9, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Avocado monounsaturated fat replaces saturated fat.',
    ingredients: [
      { item: 'Rye bread', qty: 2, unit: 'slice', aisle: 'Bakery' },
      { item: 'Avocado', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Tomato', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Lemon', qty: 0.25, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 'b_egg_white_scramble', name: 'Egg-white veggie scramble',
    category: 'breakfast', kcal: 260, protein: 22, type: 'veg',
    contains: ['eggs'],
    ldlNote: 'Egg whites keep protein high with no dietary cholesterol.',
    ingredients: [
      { item: 'Eggs', qty: 1, unit: 'pc', aisle: 'Dairy & alternatives' },
      { item: 'Egg whites', qty: 2, unit: 'pc', aisle: 'Dairy & alternatives' },
      { item: 'Spinach', qty: 50, unit: 'g', aisle: 'Produce' },
      { item: 'Bell pepper', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'b_yogurt_bowl', name: 'Greek-style yogurt, fruit & seed bowl',
    category: 'breakfast', kcal: 300, protein: 18, type: 'veg',
    contains: ['dairy', 'nuts'],
    ldlNote: 'Cultured dairy in moderation + plant sterols from seeds.',
    ingredients: [
      { item: 'Low-fat yogurt', qty: 170, unit: 'g', aisle: 'Dairy & alternatives' },
      { item: 'Banana', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Almonds', qty: 12, unit: 'g', aisle: 'Nuts & seeds' },
      { item: 'Pumpkin seeds', qty: 10, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },
  {
    id: 'b_tofu_scramble', name: 'Turmeric tofu scramble',
    category: 'breakfast', kcal: 290, protein: 20, type: 'veg',
    contains: [],
    ldlNote: 'Soy protein modestly lowers LDL; zero cholesterol.',
    ingredients: [
      { item: 'Firm tofu', qty: 150, unit: 'g', aisle: 'Refrigerated' },
      { item: 'Turmeric', qty: 0.5, unit: 'tsp', aisle: 'Spices' },
      { item: 'Spinach', qty: 50, unit: 'g', aisle: 'Produce' },
      { item: 'Cherry tomatoes', qty: 60, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'b_smoothie', name: 'Green oat & berry smoothie',
    category: 'breakfast', kcal: 280, protein: 14, type: 'veg',
    contains: ['gluten', 'dairy'],
    ldlNote: 'Blended oats + greens deliver soluble fiber on the go.',
    ingredients: [
      { item: 'Rolled oats', qty: 30, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Kefir', qty: 200, unit: 'ml', aisle: 'Dairy & alternatives' },
      { item: 'Frozen berries', qty: 80, unit: 'g', aisle: 'Frozen' },
      { item: 'Spinach', qty: 30, unit: 'g', aisle: 'Produce' },
      { item: 'Ground flaxseed', qty: 10, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },
  {
    id: 'b_shakshuka', name: 'Light shakshuka (eggs in tomato)',
    category: 'breakfast', kcal: 320, protein: 17, type: 'veg',
    contains: ['eggs', 'gluten'],
    ldlNote: 'Tomato, pepper and olive oil — a Mediterranean classic.',
    ingredients: [
      { item: 'Eggs', qty: 2, unit: 'pc', aisle: 'Dairy & alternatives' },
      { item: 'Canned chopped tomatoes', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Bell pepper', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Onion', qty: 0.25, unit: 'pc', aisle: 'Produce' },
      { item: 'Wholegrain pita', qty: 1, unit: 'pc', aisle: 'Bakery' },
      { item: 'Olive oil', qty: 1, unit: 'tsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'b_chia_pudding', name: 'Vanilla chia pudding with kiwi',
    category: 'breakfast', kcal: 270, protein: 10, type: 'veg',
    contains: ['dairy'],
    ldlNote: 'Chia omega-3 and fiber; no added saturated fat.',
    ingredients: [
      { item: 'Chia seeds', qty: 30, unit: 'g', aisle: 'Nuts & seeds' },
      { item: 'Unsweetened soy milk', qty: 200, unit: 'ml', aisle: 'Dairy & alternatives' },
      { item: 'Kiwi', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Honey', qty: 1, unit: 'tsp', aisle: 'Pantry' },
    ],
  },
  {
    id: 'b_muesli', name: 'Bircher muesli with grated apple',
    category: 'breakfast', kcal: 330, protein: 11, type: 'veg',
    contains: ['gluten', 'nuts', 'dairy'],
    ldlNote: 'Raw oats soaked overnight maximise soluble fiber.',
    ingredients: [
      { item: 'Rolled oats', qty: 50, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Apple', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Low-fat yogurt', qty: 100, unit: 'g', aisle: 'Dairy & alternatives' },
      { item: 'Hazelnuts', qty: 12, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },

  /* ------------------------------- LUNCH ------------------------------- */
  {
    id: 'l_chickpea_salad', name: 'Mediterranean chickpea salad',
    category: 'lunch', kcal: 430, protein: 18, type: 'veg',
    contains: [],
    ldlNote: 'Chickpea fiber + olive oil; no cholesterol.',
    ingredients: [
      { item: 'Canned chickpeas', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Cucumber', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Tomato', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Red onion', qty: 0.25, unit: 'pc', aisle: 'Produce' },
      { item: 'Parsley', qty: 10, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
      { item: 'Lemon', qty: 0.5, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 'l_lentil_soup', name: 'Red lentil & vegetable soup',
    category: 'lunch', kcal: 380, protein: 19, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Lentils are among the best LDL-lowering legumes.',
    ingredients: [
      { item: 'Red lentils', qty: 80, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Carrot', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Celery', qty: 1, unit: 'stalk', aisle: 'Produce' },
      { item: 'Onion', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Vegetable stock', qty: 400, unit: 'ml', aisle: 'Canned goods' },
      { item: 'Wholegrain bread', qty: 1, unit: 'slice', aisle: 'Bakery' },
    ],
  },
  {
    id: 'l_tuna_white_bean', name: 'Tuna & white bean salad',
    category: 'lunch', kcal: 410, protein: 32, type: 'fish',
    contains: ['fish'],
    ldlNote: 'Omega-3 fish + soluble-fiber beans.',
    ingredients: [
      { item: 'Canned tuna (in water)', qty: 1, unit: 'can', aisle: 'Canned goods' },
      { item: 'Canned cannellini beans', qty: 120, unit: 'g', aisle: 'Canned goods' },
      { item: 'Cherry tomatoes', qty: 80, unit: 'g', aisle: 'Produce' },
      { item: 'Rocket / arugula', qty: 40, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
      { item: 'Lemon', qty: 0.5, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 'l_quinoa_bowl', name: 'Quinoa tabbouleh power bowl',
    category: 'lunch', kcal: 420, protein: 14, type: 'veg',
    contains: [],
    ldlNote: 'Whole-grain quinoa + herbs, heart-healthy fats.',
    ingredients: [
      { item: 'Quinoa', qty: 70, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Cucumber', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Tomato', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Parsley', qty: 15, unit: 'g', aisle: 'Produce' },
      { item: 'Mint', qty: 5, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'l_hummus_wrap', name: 'Hummus & roasted veg wrap',
    category: 'lunch', kcal: 400, protein: 13, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Chickpea hummus and veg; no saturated animal fat.',
    ingredients: [
      { item: 'Wholegrain tortilla', qty: 1, unit: 'pc', aisle: 'Bakery' },
      { item: 'Hummus', qty: 60, unit: 'g', aisle: 'Refrigerated' },
      { item: 'Zucchini', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Bell pepper', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Baby spinach', qty: 30, unit: 'g', aisle: 'Produce' },
    ],
  },
  {
    id: 'l_salmon_salad', name: 'Salmon & barley grain salad',
    category: 'lunch', kcal: 460, protein: 30, type: 'fish',
    contains: ['fish', 'gluten'],
    ldlNote: 'Barley beta-glucan + omega-3 salmon.',
    ingredients: [
      { item: 'Salmon fillet', qty: 120, unit: 'g', aisle: 'Fish & seafood' },
      { item: 'Pearl barley', qty: 60, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Baby spinach', qty: 40, unit: 'g', aisle: 'Produce' },
      { item: 'Cucumber', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'l_minestrone', name: 'Bean & barley minestrone',
    category: 'lunch', kcal: 360, protein: 16, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Double soluble fiber from beans and barley.',
    ingredients: [
      { item: 'Canned mixed beans', qty: 120, unit: 'g', aisle: 'Canned goods' },
      { item: 'Pearl barley', qty: 40, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Carrot', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Celery', qty: 1, unit: 'stalk', aisle: 'Produce' },
      { item: 'Canned chopped tomatoes', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Vegetable stock', qty: 400, unit: 'ml', aisle: 'Canned goods' },
    ],
  },
  {
    id: 'l_falafel_bowl', name: 'Baked falafel & tahini bowl',
    category: 'lunch', kcal: 440, protein: 17, type: 'veg',
    contains: ['nuts'],
    ldlNote: 'Baked (not fried) chickpeas + sesame tahini.',
    ingredients: [
      { item: 'Canned chickpeas', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Tahini', qty: 20, unit: 'g', aisle: 'Pantry' },
      { item: 'Mixed salad greens', qty: 50, unit: 'g', aisle: 'Produce' },
      { item: 'Tomato', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Brown rice (cooked)', qty: 100, unit: 'g', aisle: 'Grains & cereal' },
    ],
  },
  {
    id: 'l_sardine_toast', name: 'Sardine & avocado open toast',
    category: 'lunch', kcal: 390, protein: 24, type: 'fish',
    contains: ['fish', 'gluten'],
    ldlNote: 'Sardines are rich in omega-3 and very affordable.',
    ingredients: [
      { item: 'Canned sardines', qty: 1, unit: 'can', aisle: 'Canned goods' },
      { item: 'Wholegrain bread', qty: 2, unit: 'slice', aisle: 'Bakery' },
      { item: 'Avocado', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Lemon', qty: 0.25, unit: 'pc', aisle: 'Produce' },
      { item: 'Rocket / arugula', qty: 20, unit: 'g', aisle: 'Produce' },
    ],
  },
  {
    id: 'l_chicken_grain', name: 'Lemon-herb chicken grain bowl',
    category: 'lunch', kcal: 450, protein: 35, type: 'poultry',
    contains: [],
    ldlNote: 'Lean skinless poultry instead of red meat.',
    ingredients: [
      { item: 'Chicken breast', qty: 120, unit: 'g', aisle: 'Poultry' },
      { item: 'Bulgur wheat', qty: 60, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Cucumber', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Cherry tomatoes', qty: 60, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
      { item: 'Lemon', qty: 0.5, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 'l_caprese_lentil', name: 'Lentil & roasted-pepper salad',
    category: 'lunch', kcal: 370, protein: 18, type: 'veg',
    contains: [],
    ldlNote: 'Puy lentils keep you full on few calories.',
    ingredients: [
      { item: 'Canned green lentils', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Roasted red peppers', qty: 60, unit: 'g', aisle: 'Canned goods' },
      { item: 'Rocket / arugula', qty: 40, unit: 'g', aisle: 'Produce' },
      { item: 'Red onion', qty: 0.25, unit: 'pc', aisle: 'Produce' },
      { item: 'Balsamic vinegar', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'l_edamame_soba', name: 'Edamame & soba noodle salad',
    category: 'lunch', kcal: 410, protein: 20, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Soy + buckwheat, both linked to lower cholesterol.',
    ingredients: [
      { item: 'Soba noodles', qty: 70, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Frozen edamame', qty: 80, unit: 'g', aisle: 'Frozen' },
      { item: 'Carrot', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Spring onion', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Sesame oil', qty: 1, unit: 'tsp', aisle: 'Oils & vinegar' },
      { item: 'Low-sodium soy sauce', qty: 1, unit: 'tbsp', aisle: 'Pantry' },
    ],
  },

  /* ------------------------------- DINNER ------------------------------ */
  {
    id: 'd_baked_salmon', name: 'Baked salmon, greens & sweet potato',
    category: 'dinner', kcal: 520, protein: 34, type: 'fish',
    contains: ['fish'],
    ldlNote: 'Omega-3 salmon; baked, not fried.',
    ingredients: [
      { item: 'Salmon fillet', qty: 140, unit: 'g', aisle: 'Fish & seafood' },
      { item: 'Sweet potato', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Broccoli', qty: 120, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
      { item: 'Lemon', qty: 0.5, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 'd_chickpea_curry', name: 'Chickpea & spinach coconut curry',
    category: 'dinner', kcal: 480, protein: 18, type: 'veg',
    contains: [],
    ldlNote: 'Plant protein + fiber; uses light coconut milk sparingly.',
    ingredients: [
      { item: 'Canned chickpeas', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Spinach', qty: 80, unit: 'g', aisle: 'Produce' },
      { item: 'Light coconut milk', qty: 100, unit: 'ml', aisle: 'Canned goods' },
      { item: 'Canned chopped tomatoes', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Brown rice', qty: 60, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Curry powder', qty: 1, unit: 'tbsp', aisle: 'Spices' },
    ],
  },
  {
    id: 'd_white_fish', name: 'Herb-baked white fish with ratatouille',
    category: 'dinner', kcal: 430, protein: 33, type: 'fish',
    contains: ['fish'],
    ldlNote: 'Lean white fish + olive-oil vegetables.',
    ingredients: [
      { item: 'White fish fillet (cod/haddock)', qty: 150, unit: 'g', aisle: 'Fish & seafood' },
      { item: 'Zucchini', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Aubergine / eggplant', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Canned chopped tomatoes', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'd_lentil_bolognese', name: 'Lentil bolognese with wholewheat pasta',
    category: 'dinner', kcal: 510, protein: 22, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Lentils replace mince — fiber up, saturated fat down.',
    ingredients: [
      { item: 'Canned green lentils', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Wholewheat pasta', qty: 70, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Canned chopped tomatoes', qty: 200, unit: 'g', aisle: 'Canned goods' },
      { item: 'Onion', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Carrot', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'd_stuffed_pepper', name: 'Quinoa & bean stuffed peppers',
    category: 'dinner', kcal: 450, protein: 17, type: 'veg',
    contains: [],
    ldlNote: 'Whole grains + beans, naturally low in saturated fat.',
    ingredients: [
      { item: 'Bell pepper', qty: 2, unit: 'pc', aisle: 'Produce' },
      { item: 'Quinoa', qty: 60, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Canned black beans', qty: 120, unit: 'g', aisle: 'Canned goods' },
      { item: 'Sweetcorn', qty: 60, unit: 'g', aisle: 'Canned goods' },
      { item: 'Onion', qty: 0.5, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 'd_chicken_traybake', name: 'Mediterranean chicken traybake',
    category: 'dinner', kcal: 490, protein: 38, type: 'poultry',
    contains: [],
    ldlNote: 'Skinless chicken roasted with olive oil & veg.',
    ingredients: [
      { item: 'Chicken breast', qty: 140, unit: 'g', aisle: 'Poultry' },
      { item: 'Cherry tomatoes', qty: 100, unit: 'g', aisle: 'Produce' },
      { item: 'Zucchini', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Red onion', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'New potatoes', qty: 150, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'd_tofu_stirfry', name: 'Ginger tofu & vegetable stir-fry',
    category: 'dinner', kcal: 440, protein: 24, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Soy protein + lots of veg over brown rice.',
    ingredients: [
      { item: 'Firm tofu', qty: 150, unit: 'g', aisle: 'Refrigerated' },
      { item: 'Mixed stir-fry vegetables', qty: 200, unit: 'g', aisle: 'Produce' },
      { item: 'Brown rice', qty: 60, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Low-sodium soy sauce', qty: 1, unit: 'tbsp', aisle: 'Pantry' },
      { item: 'Fresh ginger', qty: 10, unit: 'g', aisle: 'Produce' },
      { item: 'Sesame oil', qty: 1, unit: 'tsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'd_tuna_pasta', name: 'Tuna, tomato & caper wholewheat pasta',
    category: 'dinner', kcal: 500, protein: 31, type: 'fish',
    contains: ['fish', 'gluten'],
    ldlNote: 'Omega-3 tuna with fiber-rich wholewheat pasta.',
    ingredients: [
      { item: 'Canned tuna (in water)', qty: 1, unit: 'can', aisle: 'Canned goods' },
      { item: 'Wholewheat pasta', qty: 70, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Canned chopped tomatoes', qty: 150, unit: 'g', aisle: 'Canned goods' },
      { item: 'Capers', qty: 10, unit: 'g', aisle: 'Pantry' },
      { item: 'Garlic', qty: 1, unit: 'clove', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'd_veg_chili', name: 'Three-bean vegetable chili',
    category: 'dinner', kcal: 460, protein: 21, type: 'veg',
    contains: [],
    ldlNote: 'Beans are the LDL hero of this hearty bowl.',
    ingredients: [
      { item: 'Canned mixed beans', qty: 200, unit: 'g', aisle: 'Canned goods' },
      { item: 'Canned chopped tomatoes', qty: 200, unit: 'g', aisle: 'Canned goods' },
      { item: 'Bell pepper', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Onion', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Brown rice', qty: 60, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Smoked paprika', qty: 1, unit: 'tsp', aisle: 'Spices' },
    ],
  },
  {
    id: 'd_mackerel', name: 'Grilled mackerel with beet & orange salad',
    category: 'dinner', kcal: 470, protein: 29, type: 'fish',
    contains: ['fish'],
    ldlNote: 'Mackerel is one of the richest omega-3 fish.',
    ingredients: [
      { item: 'Mackerel fillet', qty: 130, unit: 'g', aisle: 'Fish & seafood' },
      { item: 'Cooked beetroot', qty: 100, unit: 'g', aisle: 'Produce' },
      { item: 'Orange', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Mixed salad greens', qty: 50, unit: 'g', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'd_aubergine_bake', name: 'Aubergine & chickpea tomato bake',
    category: 'dinner', kcal: 420, protein: 16, type: 'veg',
    contains: [],
    ldlNote: 'A cheese-light Mediterranean bake, all plant-based.',
    ingredients: [
      { item: 'Aubergine / eggplant', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Canned chickpeas', qty: 120, unit: 'g', aisle: 'Canned goods' },
      { item: 'Canned chopped tomatoes', qty: 200, unit: 'g', aisle: 'Canned goods' },
      { item: 'Onion', qty: 0.5, unit: 'pc', aisle: 'Produce' },
      { item: 'Olive oil', qty: 1, unit: 'tbsp', aisle: 'Oils & vinegar' },
    ],
  },
  {
    id: 'd_chicken_soup', name: 'Lemon chicken & orzo soup',
    category: 'dinner', kcal: 410, protein: 30, type: 'poultry',
    contains: ['gluten'],
    ldlNote: 'Light broth-based; lean poultry, no cream.',
    ingredients: [
      { item: 'Chicken breast', qty: 100, unit: 'g', aisle: 'Poultry' },
      { item: 'Orzo pasta', qty: 50, unit: 'g', aisle: 'Grains & cereal' },
      { item: 'Carrot', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Celery', qty: 1, unit: 'stalk', aisle: 'Produce' },
      { item: 'Chicken stock', qty: 400, unit: 'ml', aisle: 'Canned goods' },
      { item: 'Lemon', qty: 0.5, unit: 'pc', aisle: 'Produce' },
    ],
  },

  /* ------------------------------- SNACK ------------------------------- */
  {
    id: 's_apple_pb', name: 'Apple slices with almond butter',
    category: 'snack', kcal: 180, protein: 5, type: 'veg',
    contains: ['nuts'],
    ldlNote: 'Almonds + pectin, a heart-healthy combo.',
    ingredients: [
      { item: 'Apple', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Almond butter', qty: 15, unit: 'g', aisle: 'Pantry' },
    ],
  },
  {
    id: 's_hummus_veg', name: 'Carrot & cucumber with hummus',
    category: 'snack', kcal: 150, protein: 5, type: 'veg',
    contains: [],
    ldlNote: 'Chickpea dip + raw veg, no saturated fat.',
    ingredients: [
      { item: 'Hummus', qty: 50, unit: 'g', aisle: 'Refrigerated' },
      { item: 'Carrot', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Cucumber', qty: 0.5, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 's_mixed_nuts', name: 'Small handful of mixed nuts',
    category: 'snack', kcal: 170, protein: 6, type: 'veg',
    contains: ['nuts'],
    ldlNote: 'A daily handful of nuts is linked to lower LDL.',
    ingredients: [
      { item: 'Mixed unsalted nuts', qty: 25, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },
  {
    id: 's_kefir_fruit', name: 'Kefir with a handful of berries',
    category: 'snack', kcal: 140, protein: 8, type: 'veg',
    contains: ['dairy'],
    ldlNote: 'Cultured kefir, gut-friendly and light.',
    ingredients: [
      { item: 'Kefir', qty: 200, unit: 'ml', aisle: 'Dairy & alternatives' },
      { item: 'Mixed berries', qty: 60, unit: 'g', aisle: 'Produce' },
    ],
  },
  {
    id: 's_edamame', name: 'Steamed edamame with sea salt',
    category: 'snack', kcal: 130, protein: 11, type: 'veg',
    contains: [],
    ldlNote: 'Soy protein snack, very filling for the calories.',
    ingredients: [
      { item: 'Frozen edamame', qty: 100, unit: 'g', aisle: 'Frozen' },
    ],
  },
  {
    id: 's_oatcakes', name: 'Oatcakes with avocado smash',
    category: 'snack', kcal: 190, protein: 4, type: 'veg',
    contains: ['gluten'],
    ldlNote: 'Oat fiber + avocado good fats.',
    ingredients: [
      { item: 'Oatcakes', qty: 2, unit: 'pc', aisle: 'Bakery' },
      { item: 'Avocado', qty: 0.25, unit: 'pc', aisle: 'Produce' },
    ],
  },
  {
    id: 's_orange_nuts', name: 'Orange & a few walnuts',
    category: 'snack', kcal: 160, protein: 4, type: 'veg',
    contains: ['nuts'],
    ldlNote: 'Vitamin C + walnut omega-3.',
    ingredients: [
      { item: 'Orange', qty: 1, unit: 'pc', aisle: 'Produce' },
      { item: 'Walnuts', qty: 15, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },
  {
    id: 's_yogurt_seeds', name: 'Yogurt with pumpkin seeds',
    category: 'snack', kcal: 160, protein: 12, type: 'veg',
    contains: ['dairy'],
    ldlNote: 'Protein-rich, modest portion of cultured dairy.',
    ingredients: [
      { item: 'Low-fat yogurt', qty: 150, unit: 'g', aisle: 'Dairy & alternatives' },
      { item: 'Pumpkin seeds', qty: 12, unit: 'g', aisle: 'Nuts & seeds' },
    ],
  },
];

if (typeof module !== 'undefined') { module.exports = { RECIPES }; }
