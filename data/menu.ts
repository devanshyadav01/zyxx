// Source: public/brand/menu.pdf, pages 3–12. Prices follow the listed option order.
export type MenuItem = {
  name: string;
  price: string;
  description: string;
  slug: string;
};

export type MenuCategory = {
  slug: string;
  name: string;
  items: MenuItem[];
};

export const categories: MenuCategory[] = [
  {
    slug: "signature-dishes",
    name: "Signature Dishes",
    items: [
      {
        name: "Laal Naan & Labneh",
        price: "₹549",
        description:
          "Chilly sesame crust naan bread, creamy roasted garlic labneh",
        slug: "laal-naan-labneh",
      },
      {
        name: "Confit Garlic Cottage Cheese",
        price: "₹579",
        description:
          "Confit garlic, soft creamy cottage cheese, malai broccoli",
        slug: "confit-garlic-cottage-cheese",
      },
      {
        name: "Avocado Cheddar Spaghetti",
        price: "₹599",
        description: "Avocado cheddar cream sauce, spaghetti",
        slug: "avocado-cheddar-spaghetti",
      },
      {
        name: "Mezze Flame Tikka",
        price: "₹589",
        description:
          "Flame grilled chicken, middle eastern spices, creamy hummus, mezze accompaniments",
        slug: "mezze-flame-tikka",
      },
      {
        name: "Tempura Prawns & Thecha",
        price: "₹799",
        description: "Tempura fried prawns paired with spicy thecha sauce",
        slug: "tempura-prawns-thecha",
      },
      {
        name: "Mutton Burrah Lazeez",
        price: "₹849",
        description:
          "Lamb chops marinated in aromatic spices, fresh herbs & hung curd, cooked in tandoor",
        slug: "mutton-burrah-lazeez",
      },
    ],
  },
  {
    slug: "soups",
    name: "Soups",
    items: [
      {
        name: "Smoked Tomato & Basil Cappuccino",
        price: "₹489",
        description:
          "Velvety blend of smoked tomatoes and fresh basil, frothy cappuccino",
        slug: "smoked-tomato-basil-cappuccino",
      },
      {
        name: "Sweet Corn And Burnt Garlic Soup",
        price: "₹489",
        description:
          "Comforting sweetcorn cream infused with deep nutty burnt garlic",
        slug: "sweet-corn-and-burnt-garlic-soup",
      },
      {
        name: "Himalayan Thukpa - Veg / Chicken",
        price: "₹489 / ₹539",
        description: "Hearty himalayan noodle soup brimming with veggies",
        slug: "himalayan-thukpa-veg-chicken",
      },
      {
        name: "Korean Gochujang Ramen Broth - Veg / Chicken",
        price: "₹489 / ₹539",
        description: "Bold & spicy broth, gochujang & garlic, umami aromats",
        slug: "korean-gochujang-ramen-broth-veg-chicken",
      },
      {
        name: "Asian Choice - Veg / Chicken / Prawns",
        price: "₹489 / ₹539 / ₹599",
        description: "Manchow / hot & sour",
        slug: "asian-choice-veg-chicken-prawns",
      },
    ],
  },
  {
    slug: "salads",
    name: "Salads",
    items: [
      {
        name: "Green Salad",
        price: "₹275",
        description: "A Fresh Medley of crispy lettuce and seasonal greens",
        slug: "green-salad",
      },
      {
        name: "Quinoa, Guacamole & Prunes",
        price: "₹579",
        description:
          "Avocado, pickled cucumbers, quinoa, prunes, orange dressing",
        slug: "quinoa-guacamole-prunes",
      },
      {
        name: "Berry Burrata, Brioche Croutons",
        price: "₹599",
        description:
          "Berry stuffed burrata cheese, greens and garlic roasted croutons",
        slug: "berry-burrata-brioche-croutons",
      },
      {
        name: "Fig & Chevre",
        price: "₹599",
        description: "Mix leaves, fresh figs, goat cheese, grapefruit",
        slug: "fig-chevre",
      },
      {
        name: "Chicken Tikka Salad",
        price: "₹629",
        description:
          "Chicken tikka, iceberg, julienne capsicum and onions, lime",
        slug: "chicken-tikka-salad",
      },
      {
        name: "Peri Peri Chicken Caesar Salad",
        price: "₹649",
        description:
          "Classical chicken caesar salad topped with crisp fried peri peri chicken",
        slug: "peri-peri-chicken-caesar-salad",
      },
    ],
  },
  {
    slug: "dim-sums-bao",
    name: "Dim Sums & Bao",
    items: [
      {
        name: "Crispy Wild Shrooms Bao",
        price: "₹599",
        description: "Crisp fried mushrooms wok tossed",
        slug: "crispy-wild-shrooms-bao",
      },
      {
        name: "Five Spiced Cottage Cheese Bao",
        price: "₹599",
        description: "Fried cottage cheese, five spice powder",
        slug: "five-spiced-cottage-cheese-bao",
      },
      {
        name: "Crunchy Broccoli & Chestnuts Dim Sums",
        price: "₹579",
        description: "Broccoli florets, water chestnuts crunch",
        slug: "crunchy-broccoli-chestnuts-dim-sums",
      },
      {
        name: "Crystal Veg Dim Sums",
        price: "₹579",
        description: "Mix veggies crunch, aromats, crystal layer",
        slug: "crystal-veg-dim-sums",
      },
      {
        name: "Jalapeno Cream Cheese Dim Sums",
        price: "₹599",
        description: "Cream cheese dumplings twisted with tangy jalapenos",
        slug: "jalapeno-cream-cheese-dim-sums",
      },
      {
        name: "Zyxxy Tandoori Dumplings – Paneer / Chicken",
        price: "₹499 / ₹579",
        description: "Juicy tandoori momos of your choice",
        slug: "zyxxy-tandoori-dumplings-paneer-chicken",
      },
      {
        name: "Teriyaki Chicken Bao",
        price: "₹599",
        description: "Sliced chicken teriyaki tossed",
        slug: "teriyaki-chicken-bao",
      },
      {
        name: "Pepper Fry Chicken Bao",
        price: "₹599",
        description: "Indian south coastal chicken fry bao",
        slug: "pepper-fry-chicken-bao",
      },
      {
        name: "Chicken & Chives Dim Sums",
        price: "₹629",
        description: "Chicken, chives and aromats",
        slug: "chicken-chives-dim-sums",
      },
      {
        name: "Cilantro Chicken Gyoza",
        price: "₹629",
        description: "Coriander flavored chicken dumplings, pan seared",
        slug: "cilantro-chicken-gyoza",
      },
    ],
  },
  {
    slug: "small-plates",
    name: "Small Plates",
    items: [
      {
        name: "Jalapeno Falafel, Cilantro Hummus",
        price: "₹529",
        description:
          "Jalapeno infused falafel served with cilantro flavored hummus",
        slug: "jalapeno-falafel-cilantro-hummus",
      },
      {
        name: "Peri Truffle Cream Fries",
        price: "₹539",
        description: "Peri peri dusted yet truffle infused cream topped",
        slug: "peri-truffle-cream-fries",
      },
      {
        name: "Delhi Chaat Plate",
        price: "₹549",
        description:
          "Cream cheese dahi poori, avocado papdi, pomegranate pearls",
        slug: "delhi-chaat-plate",
      },
      {
        name: "Peri Peri Cottage Cheese Skewers",
        price: "₹589",
        description: "Spicy peri peri marinated paneer, grilled",
        slug: "peri-peri-cottage-cheese-skewers",
      },
      {
        name: "Firecracker Lotus Stems",
        price: "₹589",
        description: "Crispy sweet and spicy lotus stem",
        slug: "firecracker-lotus-stems",
      },
      {
        name: "Charred Broccoli, Spicy Tomato Seasame",
        price: "₹599",
        description: "Charred broccoli, asian aromats and spicy sauce",
        slug: "charred-broccoli-spicy-tomato-seasame",
      },
      {
        name: "Tandoori Ananas",
        price: "₹599",
        description: "Marinated pineapple, clay oven roasted, rice crisps",
        slug: "tandoori-ananas",
      },
      {
        name: "Tandoori Chaap – Masala / Afgani",
        price: "₹599",
        description:
          "Soya chaap tandoor roasted with your choice of marination",
        slug: "tandoori-chaap-masala-afgani",
      },
      {
        name: "Makai Saag Stuffed Tandoori Aloo",
        price: "₹599",
        description: "Corn and spinach with dry nuts stuffed tandoori aloo",
        slug: "makai-saag-stuffed-tandoori-aloo",
      },
      {
        name: "Truffle & Mushroom Dahi Kebab",
        price: "₹609",
        description:
          "Classic dahi kebabs, mushrooms mixed infused with truffle oil",
        slug: "truffle-mushroom-dahi-kebab",
      },
      {
        name: "Shashlik Paneer Tikka",
        price: "₹619",
        description:
          "Spicy marinated paneer cooked in tandoor with diced onion and peppers",
        slug: "shashlik-paneer-tikka",
      },
      {
        name: "Tri Pepper Wok Tossed Paneer",
        price: "₹619",
        description: "Chili paneer tossed with bell peppers",
        slug: "tri-pepper-wok-tossed-paneer",
      },
      {
        name: "Portobello Mushroom Tikka",
        price: "₹629",
        description: "Marinated portobello mushroom, tandoor roasted",
        slug: "portobello-mushroom-tikka",
      },
      {
        name: "Tandoori Sarson Ke Phool",
        price: "₹629",
        description: "Mustard marinated broccoli cooked in tandoor",
        slug: "tandoori-sarson-ke-phool",
      },
      {
        name: "Bhut Jolokia Cheese Fingers",
        price: "₹639",
        description:
          "Cottage cheese, mozzarella cheese with chiles, fried fingers",
        slug: "bhut-jolokia-cheese-fingers",
      },
      {
        name: "Bhaang Chicken Tikka",
        price: "₹689",
        description:
          "Spiced chicken tikka, hemp seeds for an earthy & aromatic twist, 100% non-intoxicating",
        slug: "bhaang-chicken-tikka",
      },
      {
        name: "Peri Peri Chicken Tikka",
        price: "₹689",
        description: "Spicy peri peri marinade, hung curd and spices",
        slug: "peri-peri-chicken-tikka",
      },
      {
        name: "Jujeh Chicken Kebab",
        price: "₹689",
        description: "Succulent saffron marinated chicken, persian flavors",
        slug: "jujeh-chicken-kebab",
      },
      {
        name: "Guntur Chilli Chicken",
        price: "₹689",
        description: "Chilli chicken with guntur chilies",
        slug: "guntur-chilli-chicken",
      },
      {
        name: "Drums Of Heaven",
        price: "₹689",
        description:
          "Chicken lollipops tossed in sweet spicy sauce and five spice powder",
        slug: "drums-of-heaven",
      },
      {
        name: "Cheesy Chicken Tikka Cigars",
        price: "₹699",
        description: "Chicken tikka chopped and cheese stuffed cigars",
        slug: "cheesy-chicken-tikka-cigars",
      },
      {
        name: "Gondhoraj Fish Tikka",
        price: "₹729",
        description: "Bengal special lemon flavored fish tikka",
        slug: "gondhoraj-fish-tikka",
      },
      {
        name: "Chilli Fiery Fish",
        price: "₹749",
        description: "Sliced fish dust fried and tossed in spicy sauce",
        slug: "chilli-fiery-fish",
      },
      {
        name: "Desi Fish N Chips",
        price: "₹749",
        description: "Amritsari fish served with indian spiced potato wedges",
        slug: "desi-fish-n-chips",
      },
      {
        name: "Mutton Galouti Kebab",
        price: "₹749",
        description: "Mouth melting lamb kebabs from the land of nawabs",
        slug: "mutton-galouti-kebab",
      },
      {
        name: "Gilafi Mutton Seekh",
        price: "₹749",
        description: "Spicy mutton seekh, peppers wrapped, clay oven cooked",
        slug: "gilafi-mutton-seekh",
      },
      {
        name: "Flame Kissed, Chimichurri Prawns",
        price: "₹799",
        description: "Tandoor roasted prawns, chimichurri drizzle",
        slug: "flame-kissed-chimichurri-prawns",
      },
    ],
  },
  {
    slug: "sushi-rolls",
    name: "Sushi Rolls",
    items: [
      {
        name: "Avocado Crunch Roll",
        price: "₹699",
        description: "Avocado, tanuki, cucumber, dynamite drizzle",
        slug: "avocado-crunch-roll",
      },
      {
        name: "Spicy Truffle Shitake",
        price: "₹699",
        description: "Shitake, togarashi, truffle oil",
        slug: "spicy-truffle-shitake",
      },
      {
        name: "Asparagus Cream Cheese Roll",
        price: "₹699",
        description: "Tempura asparagus, cream cheese, spicy mayo",
        slug: "asparagus-cream-cheese-roll",
      },
      {
        name: "Tofu Teriyaki Roll",
        price: "₹699",
        description: "Protein rich, flavorful with a sweet-savory glaze",
        slug: "tofu-teriyaki-roll",
      },
      {
        name: "ZYXX Glazed Chicken Roll",
        price: "₹789",
        description: "In house glazed chicken roll",
        slug: "zyxx-glazed-chicken-roll",
      },
      {
        name: "Thai Basil Chicken Roll",
        price: "₹789",
        description: "Diced chicken, thai herbs, garlic",
        slug: "thai-basil-chicken-roll",
      },
      {
        name: "Blue Dragon Roll",
        price: "₹799",
        description: "Blue pea rice, prawns, asparagus, pickled roots, tobiko",
        slug: "blue-dragon-roll",
      },
      {
        name: "Prawns California Roll",
        price: "₹829",
        description: "Tempura fried prawns, avocado, cucumber",
        slug: "prawns-california-roll",
      },
    ],
  },
  {
    slug: "sharing-boards",
    name: "ZYXX Sharing Boards",
    items: [
      {
        name: "Masala Papad",
        price: "₹275",
        description:
          "Crispy papad topped with spicy masala, onions, and fresh herbs.",
        slug: "masala-papad",
      },
      {
        name: "Bar Brawl",
        price: "₹349",
        description: "Paprika cheeselings, podi makhanas & surprise peanuts",
        slug: "bar-brawl",
      },
      {
        name: "Herbivore Mezze Boards",
        price: "₹1499",
        description:
          "Falafel, fatayer, cottage cheese shish, spinach ricotta cigars, hummus, muhammara, tzatziki, mutabal, tabbouleh, Lebanese pickle, paprika lavash, pita",
        slug: "herbivore-mezze-boards",
      },
      {
        name: "Tandoori Temptation – Green Side",
        price: "₹1499",
        description:
          "Truffle mushroom dahi kebab, paneer tikka, afghani chaap, subz kebab, tandoori broccoli, tangy mango chutney, mint chutney and spicy tomato sesame chutney",
        slug: "tandoori-temptation-green-side",
      },
      {
        name: "The Tokyo Rolls – Veg Sushi Board",
        price: "₹1699",
        description:
          "Spicy truffle shitake, avocado crunch roll, asparagus cream cheese roll",
        slug: "the-tokyo-rolls-veg-sushi-board",
      },
      {
        name: "Carnivore’s Mezze Boards",
        price: "₹1899",
        description:
          "Zaatar chicken, kibbeh, charmoula fish, chicken fatayer, hummus, muhammara, tzatziki, mutabal, tabbouleh, Lebanese pickle, paprika lavash, pita",
        slug: "carnivores-mezze-boards",
      },
      {
        name: "Tandoori Temptation – Red Side",
        price: "₹1899",
        description:
          "Peri peri chicken tikka, jujeh chicken, gondhoraj fish tikka, mutton seekh, tangy mango chutney, mint chutney and spicy tomato sesame chutney",
        slug: "tandoori-temptation-red-side",
      },
      {
        name: "The Tokyo Rolls – Non-veg Sushi Board",
        price: "₹1999",
        description:
          "Thai basil chicken roll, blue dragon roll, prawns california roll",
        slug: "the-tokyo-rolls-non-veg-sushi-board",
      },
    ],
  },
  {
    slug: "pizzas",
    name: "Thin Crust Pizzas",
    items: [
      {
        name: "Triple Cheese Corn Explosion",
        price: "₹599",
        description: "Butter tossed corns, 3 cheese topped",
        slug: "triple-cheese-corn-explosion",
      },
      {
        name: "Zyxx Signature Paradise",
        price: "₹629",
        description: "Garden fresh veggies, four cheeses",
        slug: "zyxx-signature-paradise",
      },
      {
        name: "The Fungi & Florets",
        price: "₹629",
        description: "Mushrooms & broccoli",
        slug: "the-fungi-florets",
      },
      {
        name: "Wok Tossed Tops - Paneer / Chicken",
        price: "₹629 / ₹669",
        description: "Chili asian topping of your choice",
        slug: "wok-tossed-tops-paneer-chicken",
      },
      {
        name: "Chicken Pepperoni Pizza",
        price: "₹679",
        description: "Chicken pepperoni, gooey mozzarella, crisp crust",
        slug: "chicken-pepperoni-pizza",
      },
      {
        name: "Peri Peri Chicken Pizza",
        price: "₹679",
        description: "Peri peri tossed chicken dices, onions",
        slug: "peri-peri-chicken-pizza",
      },
    ],
  },
  {
    slug: "pastas-risottos",
    name: "Pastas & Risottos",
    items: [
      {
        name: "Velvet Alfredo Penne",
        price: "₹579",
        description: "Penne pasta in creamy alfredo sauce",
        slug: "velvet-alfredo-penne",
      },
      {
        name: "Spicy Roman Penne",
        price: "₹579",
        description: "Penne pasta in arrabbiata sauce",
        slug: "spicy-roman-penne",
      },
      {
        name: "Spaghetti Aglio Olio",
        price: "₹599",
        description: "Spaghetti, olive oil, garlic and parmesan",
        slug: "spaghetti-aglio-olio",
      },
      {
        name: "Truffle Cream Fettuccine",
        price: "₹639",
        description: "Truffle oil infused creamy sauce",
        slug: "truffle-cream-fettuccine",
      },
      {
        name: "Golden Shrooms Risotto",
        price: "₹629",
        description:
          "Creamy risotto, parmesan, finished with truffle oil and crispy mushrooms",
        slug: "golden-shrooms-risotto",
      },
      {
        name: "Chicken Thai Curry Pasta",
        price: "₹599",
        description:
          "Fusion imagined pasta cooked in red thai curry with chicken",
        slug: "chicken-thai-curry-pasta",
      },
      {
        name: "Chicken Peri Pops",
        price: "₹599",
        description: "Penne, peri peri chicken popcorns, pomodoro sauce",
        slug: "chicken-peri-pops",
      },
      {
        name: "Spicy Tomato Chicken & Prawns Risotto",
        price: "₹699",
        description:
          "Tomato infused risotto, tender grilled chicken, chilli garlic prawns on top",
        slug: "spicy-tomato-chicken-prawns-risotto",
      },
    ],
  },
  {
    slug: "main-course-veg",
    name: "Main Course Veg",
    items: [
      {
        name: "Aloo Jeera",
        price: "₹449",
        description:
          "Pan-tossed Potatoes Tempered With Cumin And Subtle Indian Spices.",
        slug: "aloo-jeera",
      },
      {
        name: "Kashmiri Dum Aloo",
        price: "₹599",
        description:
          "Baby Potatoes Simmered In A Spiced Yogurt-tomato Gravy With The Warmth Of Kashmiri Chilli.",
        slug: "kashmiri-dum-aloo",
      },
      {
        name: "Soya Chap Masala",
        price: "₹599",
        description:
          "Tandoor-roasted Soya Chaap Finished In A Robust, Spiced Masala Gravy.",
        slug: "soya-chap-masala",
      },
      {
        name: "Kadhai Mushroom Butter Masala",
        price: "₹599",
        description:
          "Wok-tossed Mushrooms In A Buttery Tomato Gravy With Kadhai Spices.",
        slug: "kadhai-mushroom-butter-masala",
      },
      {
        name: "Methi Matar Malai",
        price: "₹599",
        description:
          "Fenugreek And Green Peas In A Mildly Sweet, Creamy Cashew Gravy.",
        slug: "methi-matar-malai",
      },
      {
        name: "Subz Handi Masala",
        price: "₹639",
        description: "Mix Veggies, Onion Tomatoes, Indian Spices",
        slug: "subz-handi-masala",
      },
      {
        name: "Retro Dal Tadka",
        price: "₹649",
        description:
          "Toor Dal Tempered With Garlic, Onions Finished With Butter",
        slug: "retro-dal-tadka",
      },
      {
        name: "Grilled Exotic Veggies, Beet Mash",
        price: "₹649",
        description:
          "Exotic Veggies Pan Grilled Served With Beetroot Mash Potatoes",
        slug: "grilled-exotic-veggies-beet-mash",
      },
      {
        name: "Asian Greens Stir Fry",
        price: "₹649",
        description:
          "Broccoli, Bok Choy, Snow Peas, French Beans Dry Tossed With Garlic And Aromats",
        slug: "asian-greens-stir-fry",
      },
      {
        name: "Lahsooni Palak Paneer",
        price: "₹649",
        description:
          "Cottage Cheese Simmered In A Silky Spinach Gravy Infused With Gentle Garlic Notes.",
        slug: "lahsooni-palak-paneer",
      },
      {
        name: "Paneer Tikka Butter Masala",
        price: "₹649",
        description:
          "Char-grilled Paneer Tikka Folded Into A Rich, Buttery Tomato Gravy.",
        slug: "paneer-tikka-butter-masala",
      },
      {
        name: "Paneer Khatta Pyaz",
        price: "₹649",
        description:
          "Soft Paneer Cooked With Tangy Onions In A Bold, Rustic North Indian Masala.",
        slug: "paneer-khatta-pyaz",
      },
      {
        name: "Zyxx Shahi Paneer",
        price: "₹649",
        description:
          "A Royal Paneer Preparation In A Luxuriously Creamy, Nut-enriched Gravy.",
        slug: "zyxx-shahi-paneer",
      },
      {
        name: "Paneer Teen Mirch Masala",
        price: "₹649",
        description:
          "Paneer Kadhai Cooked With Tri Peppers In Onion Tomato Masala Gravy",
        slug: "paneer-teen-mirch-masala",
      },
      {
        name: "Zyxxing Lababdar Paneeer",
        price: "₹649",
        description:
          "Our Signature Creamy Tomato-paneer Curry—comforting, Classic & Always Satisfying.",
        slug: "zyxxing-lababdar-paneeer",
      },
      {
        name: "Shahi Malai Kofta",
        price: "₹649",
        description: "Cheese Koftas With Rich Nuts And Tomatoes Based Gravy",
        slug: "shahi-malai-kofta",
      },
      {
        name: "Zyxx Signature Dal Makhani",
        price: "₹649",
        description: "Slow Cooked Black Lentil, Finished With Butter And Cream",
        slug: "zyxx-signature-dal-makhani",
      },
    ],
  },
  {
    slug: "main-course-non-veg",
    name: "Main Course Non-Veg",
    items: [
      {
        name: "Kadhai Chicken",
        price: "₹679",
        description:
          "Clay Oven Roasted Chicken Cooked With Bell Peppers In A Smoky, Spiced Kadhai Masala.",
        slug: "kadhai-chicken",
      },
      {
        name: "Chicken Tikka Masala",
        price: "₹679",
        description:
          "Tandoor-roasted Chicken Tikka Simmered In A Creamy Tomato-based Sauce.",
        slug: "chicken-tikka-masala",
      },
      {
        name: "Chicken Curry",
        price: "₹679",
        description:
          "Classic Homestyle Chicken Curry Slow-cooked With Onion And Spice Gravies.",
        slug: "chicken-curry",
      },
      {
        name: "Chicken Do Pyaza",
        price: "₹679",
        description:
          "Chicken Cooked With Double The Onions For A Bold And Flavorful Finish",
        slug: "chicken-do-pyaza",
      },
      {
        name: "Sliced Chicken Hot Basil",
        price: "₹679",
        description: "Sliced Chicken Cooked In Hot Basil Sauce",
        slug: "sliced-chicken-hot-basil",
      },
      {
        name: "Kung Pao Chicken",
        price: "₹679",
        description: "Diced Chicken, Sweet Sour Kung Pao Sauce",
        slug: "kung-pao-chicken",
      },
      {
        name: "Zyxx Signature Murgh Makhani",
        price: "₹679",
        description: "Zyxx Has Its Own Recipe Of Butter Chicken",
        slug: "zyxx-signature-murgh-makhani",
      },
      {
        name: "Rara Murgh",
        price: "₹679",
        description:
          "Juicy Chicken and Spiced Mince Cooked Together in a Rich, Flavorful Gravy.",
        slug: "rara-murgh",
      },
      {
        name: "Chicken Changezi",
        price: "₹679",
        description:
          "Delhi-style Chicken Curry With A Creamy, Mildly Spiced Tomato Base.",
        slug: "chicken-changezi",
      },
      {
        name: "Chicken Lababdar",
        price: "₹679",
        description:
          "Succulent Chicken In A Rich, Velvety Gravy With Butter And Aromatic Spices.",
        slug: "chicken-lababdar",
      },
      {
        name: "Murgh Khatta Pyaz",
        price: "₹679",
        description:
          "Chicken Cooked With Tangy Onions in a Sharp, Robust Masala Gravy.",
        slug: "murgh-khatta-pyaz",
      },
      {
        name: "Grilled Chicken, Red Wine Jus",
        price: "₹739",
        description:
          "Grilled Chicken Breast Cooked In Red Wine Jus, Mash And Veggies",
        slug: "grilled-chicken-red-wine-jus",
      },
      {
        name: "Kashmiri Rogan Gosht",
        price: "₹739",
        description: "Spicy Mutton Prep From Kashmir",
        slug: "kashmiri-rogan-gosht",
      },
      {
        name: "Hyderabadi Mutton",
        price: "₹739",
        description: "Classic Mutton Recipe From The Land Of Nizams",
        slug: "hyderabadi-mutton",
      },
      {
        name: "Pan Seared Fish Steak",
        price: "₹789",
        description: "Mustard Marinated Fillet, Pan Seared",
        slug: "pan-seared-fish-steak",
      },
    ],
  },
  {
    slug: "rice-noodles",
    name: "Rice & Noodles",
    items: [
      {
        name: "Plain Steamed Rice",
        price: "₹349",
        description: "",
        slug: "plain-steamed-rice",
      },
      {
        name: "Fried Rice - Veg / Chicken",
        price: "₹389 / ₹449",
        description: "Chilli garlic/ szechwan",
        slug: "fried-rice-veg-chicken",
      },
      {
        name: "Hakka Noodles - Veg / Chicken",
        price: "₹389 / ₹449",
        description: "",
        slug: "hakka-noodles-veg-chicken",
      },
      {
        name: "Chilli Garlic Noodles - Veg / Chicken",
        price: "₹389 / ₹449",
        description: "",
        slug: "chilli-garlic-noodles-veg-chicken",
      },
      {
        name: "Pan Fried Noodles - Veg / Chicken",
        price: "₹399 / ₹479",
        description: "Pan fried crisp crust noodles, veggies hot garlic",
        slug: "pan-fried-noodles-veg-chicken",
      },
    ],
  },
  {
    slug: "biryanis",
    name: "Biryanis",
    items: [
      {
        name: "Subz Dum Biryani",
        price: "₹529",
        description: "Flavorful slow cooked mix veg biryani",
        slug: "subz-dum-biryani",
      },
      {
        name: "Murgh Dum Biryani",
        price: "₹579",
        description: "Slow cooked flavorful chicken biryani",
        slug: "murgh-dum-biryani",
      },
      {
        name: "Ambur Mutton Biryani",
        price: "₹649",
        description: "Famous biryani from ambur region in tamilnadu",
        slug: "ambur-mutton-biryani",
      },
    ],
  },
  {
    slug: "indian-breads",
    name: "Indian Breads",
    items: [
      {
        name: "Roti (Plain/Butter)",
        price: "₹69",
        description: "",
        slug: "roti-plain-butter",
      },
      {
        name: "Naan (Plain / Butter / Garlic)",
        price: "₹89",
        description: "",
        slug: "naan-plain-butter-garlic",
      },
      {
        name: "Missi Roti",
        price: "₹89",
        description: "",
        slug: "missi-roti",
      },
      {
        name: "Lachha Parantha (Butter/Pudina/Green Chili/ Laal Mirch)",
        price: "₹99",
        description: "",
        slug: "lachha-parantha-butter-pudina-green-chili-laal-mirch",
      },
      {
        name: "Kulcha (Mix/Paneer)",
        price: "₹109",
        description: "",
        slug: "kulcha-mix-paneer",
      },
    ],
  },
  {
    slug: "desserts",
    name: "Desserts",
    items: [
      {
        name: "Phirni – Plain / Blueberry",
        price: "₹399",
        description:
          "Slow-set Rice Pudding Delicately Flavoured, Served Plain Or With Blueberry Flavour.",
        slug: "phirni-plain-blueberry",
      },
      {
        name: "Naram Malpua, Kesari Rabri",
        price: "₹449",
        description:
          "Soft Saffron Malpua Paired With Rich, Slow-reduced Kesari Rabri.",
        slug: "naram-malpua-kesari-rabri",
      },
      {
        name: "Mango Tres Leches",
        price: "₹549",
        description: "Classic American Dessert Flavored With Mango",
        slug: "mango-tres-leches",
      },
      {
        name: "Biscoff Fudge Brownie",
        price: "₹549",
        description: "Choco Brownie, Biscoff Topped",
        slug: "biscoff-fudge-brownie",
      },
      {
        name: "Chandni Chowk To Time Square",
        price: "₹549",
        description: "New York Cheese Cake, Rasmalai On Top, Saffron Milk",
        slug: "chandni-chowk-to-time-square",
      },
      {
        name: "Apple’s Orchard",
        price: "₹549",
        description: "Apple Shaped Pineapple Mousse, Choco Soil",
        slug: "apples-orchard",
      },
      {
        name: "Shrikhand Tiramisu",
        price: "₹549",
        description: "Indian Classical Dessert, Tiramisu Styled Presented",
        slug: "shrikhand-tiramisu",
      },
    ],
  },
];
