const raw = [
  [
    "Beef taco bowl",
    "Lunch Dinner",
    15,
    4.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "salsa",
        40
      ],
      [
        "lettuce",
        40
      ]
    ],
    "Brown beef, season to taste, and serve over cooked rice with salsa and lettuce."
  ],
  [
    "Chicken broccoli rice",
    "Lunch Dinner",
    20,
    3.6,
    [
      [
        "chicken breast",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken through, steam broccoli and serve with cooked rice."
  ],
  [
    "Egg breakfast wrap",
    "Breakfast Lunch",
    10,
    2.1,
    [
      [
        "egg",
        100
      ],
      [
        "tortilla",
        60
      ],
      [
        "cheese",
        25
      ],
      [
        "spinach",
        30
      ]
    ],
    "Scramble eggs with spinach and wrap with cheese."
  ],
  [
    "Greek yogurt berry bowl",
    "Breakfast",
    5,
    2.8,
    [
      [
        "greek yogurt",
        200
      ],
      [
        "berries",
        100
      ],
      [
        "oats",
        30
      ]
    ],
    "Combine yogurt, berries and oats."
  ],
  [
    "Steak and potatoes",
    "Dinner",
    25,
    6.5,
    [
      [
        "steak",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Roast diced potatoes, cook steak to safe temperature and serve with green beans."
  ],
  [
    "Chickpea rice bowl",
    "Lunch Dinner",
    15,
    2.2,
    [
      [
        "chickpeas",
        150
      ],
      [
        "rice",
        120
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Warm chickpeas and cooked rice, wilt spinach and toss together."
  ],
  [
    "Turkey pasta",
    "Lunch Dinner",
    25,
    3.9,
    [
      [
        "ground turkey",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "tomato sauce",
        100
      ]
    ],
    "Brown turkey thoroughly and mix with cooked pasta and warmed sauce."
  ],
  [
    "Tuna sandwich",
    "Lunch",
    10,
    2.5,
    [
      [
        "tuna",
        120
      ],
      [
        "bread",
        70
      ],
      [
        "greek yogurt",
        30
      ],
      [
        "lettuce",
        30
      ]
    ],
    "Mix drained tuna and yogurt and assemble sandwich."
  ],
  [
    "Chicken quesadilla",
    "Lunch Dinner",
    15,
    3.8,
    [
      [
        "chicken breast",
        120
      ],
      [
        "tortilla",
        60
      ],
      [
        "cheese",
        40
      ],
      [
        "salsa",
        40
      ]
    ],
    "Fill tortilla with cooked chicken and cheese, toast both sides and serve with salsa."
  ],
  [
    "Oatmeal banana bowl",
    "Breakfast",
    8,
    1.5,
    [
      [
        "oats",
        60
      ],
      [
        "banana",
        100
      ],
      [
        "milk",
        150
      ]
    ],
    "Simmer oats with milk and top with banana."
  ],
  [
    "Salmon rice plate",
    "Dinner",
    25,
    6,
    [
      [
        "salmon",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ]
    ],
    "Bake salmon until safely cooked and serve with rice and steamed broccoli."
  ],
  [
    "Egg fried rice",
    "Lunch Dinner",
    15,
    2,
    [
      [
        "egg",
        100
      ],
      [
        "rice",
        180
      ],
      [
        "peas",
        80
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Scramble eggs, stir-fry with cooked rice and peas."
  ],
  [
    "Turkey potato skillet",
    "Dinner",
    25,
    3.7,
    [
      [
        "ground turkey",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ]
    ],
    "Cook diced potatoes and turkey thoroughly in a skillet, then wilt spinach."
  ],
  [
    "Cottage cheese toast",
    "Breakfast Lunch",
    5,
    2.3,
    [
      [
        "cottage cheese",
        150
      ],
      [
        "bread",
        70
      ],
      [
        "tomato",
        80
      ]
    ],
    "Toast bread and top with cottage cheese and sliced tomato."
  ],
  [
    "Chicken pasta",
    "Dinner Lunch",
    25,
    4,
    [
      [
        "chicken breast",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "tomato sauce",
        100
      ]
    ],
    "Cook chicken thoroughly and toss with cooked pasta and sauce."
  ],
  [
    "Black bean tacos",
    "Lunch Dinner",
    15,
    2.4,
    [
      [
        "black beans",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "salsa",
        50
      ],
      [
        "cheese",
        25
      ]
    ],
    "Warm beans and tortillas and assemble tacos."
  ],
  [
    "Chicken rice bowl with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam broccoli. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Chicken rice bowl with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Wilt spinach. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Chicken rice bowl with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam green beans. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Chicken potato plate with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam broccoli. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Chicken potato plate with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Wilt spinach. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Chicken potato plate with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam green beans. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Chicken pasta bowl with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam broccoli. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Chicken pasta bowl with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Wilt spinach. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Chicken pasta bowl with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam green beans. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Chicken wrap with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam broccoli. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Chicken wrap with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Wilt spinach. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Chicken wrap with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "chicken breast",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook chicken to 165\u00b0F. Steam green beans. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Turkey rice bowl with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam broccoli. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Turkey rice bowl with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Wilt spinach. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Turkey rice bowl with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam green beans. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Turkey potato plate with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam broccoli. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Turkey potato plate with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Wilt spinach. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Turkey potato plate with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam green beans. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Turkey pasta bowl with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam broccoli. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Turkey pasta bowl with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Wilt spinach. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Turkey pasta bowl with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam green beans. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Turkey wrap with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam broccoli. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Turkey wrap with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Wilt spinach. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Turkey wrap with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground turkey",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook turkey to 165\u00b0F. Steam green beans. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Beef rice bowl with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam broccoli. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Beef rice bowl with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Wilt spinach. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Beef rice bowl with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam green beans. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Beef potato plate with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam broccoli. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Beef potato plate with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Wilt spinach. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Beef potato plate with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam green beans. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Beef pasta bowl with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam broccoli. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Beef pasta bowl with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Wilt spinach. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Beef pasta bowl with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam green beans. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Beef wrap with broccoli",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam broccoli. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Beef wrap with spinach",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Wilt spinach. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Beef wrap with green beans",
    "Lunch Dinner",
    25,
    3.2,
    [
      [
        "ground beef",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook ground beef to 160\u00b0F. Steam green beans. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Salmon rice bowl with broccoli",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam broccoli. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Salmon rice bowl with spinach",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Wilt spinach. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Salmon rice bowl with green beans",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam green beans. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Salmon potato plate with broccoli",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam broccoli. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Salmon potato plate with spinach",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Wilt spinach. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Salmon potato plate with green beans",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam green beans. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Salmon pasta bowl with broccoli",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam broccoli. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Salmon pasta bowl with spinach",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Wilt spinach. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Salmon pasta bowl with green beans",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam green beans. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Salmon wrap with broccoli",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam broccoli. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Salmon wrap with spinach",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Wilt spinach. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Salmon wrap with green beans",
    "Lunch Dinner",
    25,
    4.6,
    [
      [
        "salmon",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Cook salmon to 145\u00b0F. Steam green beans. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Chickpea rice bowl with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam broccoli. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Chickpea rice bowl with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Wilt spinach. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Chickpea rice bowl with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam green beans. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Chickpea potato plate with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam broccoli. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Chickpea potato plate with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Wilt spinach. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Chickpea potato plate with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam green beans. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Chickpea pasta bowl with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam broccoli. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Chickpea pasta bowl with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Wilt spinach. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Chickpea pasta bowl with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam green beans. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Chickpea wrap with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam broccoli. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Chickpea wrap with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Wilt spinach. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Chickpea wrap with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "chickpeas",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked chickpeas. Steam green beans. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Black bean rice bowl with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam broccoli. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Black bean rice bowl with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Wilt spinach. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Black bean rice bowl with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam green beans. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Black bean potato plate with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam broccoli. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Black bean potato plate with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Wilt spinach. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Black bean potato plate with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam green beans. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Black bean pasta bowl with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam broccoli. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Black bean pasta bowl with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Wilt spinach. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Black bean pasta bowl with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "pasta",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam green beans. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Black bean wrap with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam broccoli. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Black bean wrap with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Wilt spinach. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Black bean wrap with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "black beans",
        150
      ],
      [
        "tortilla",
        60
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain and warm cooked black beans. Steam green beans. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Tuna rice bowl with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "rice",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam broccoli. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Tuna rice bowl with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "rice",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Wilt spinach. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Tuna rice bowl with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "rice",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam green beans. Serve over cooked rice. Add olive oil and season to taste."
  ],
  [
    "Tuna potato plate with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "potato",
        200
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam broccoli. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Tuna potato plate with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "potato",
        200
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Wilt spinach. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Tuna potato plate with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "potato",
        200
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam green beans. Serve with cooked diced potatoes. Add olive oil and season to taste."
  ],
  [
    "Tuna pasta bowl with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "pasta",
        150
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam broccoli. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Tuna pasta bowl with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "pasta",
        150
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Wilt spinach. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Tuna pasta bowl with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "pasta",
        150
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam green beans. Toss with cooked pasta. Add olive oil and season to taste."
  ],
  [
    "Tuna wrap with broccoli",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "tortilla",
        60
      ],
      [
        "broccoli",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam broccoli. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Tuna wrap with spinach",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "tortilla",
        60
      ],
      [
        "spinach",
        50
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Wilt spinach. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Tuna wrap with green beans",
    "Lunch Dinner",
    15,
    2.3,
    [
      [
        "tuna",
        120
      ],
      [
        "tortilla",
        60
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Drain canned tuna. Steam green beans. Fill a warmed tortilla. Add olive oil and season to taste."
  ],
  [
    "Black bean quesadilla",
    "Lunch Dinner",
    15,
    2.4,
    [
      [
        "black beans",
        130
      ],
      [
        "tortilla",
        60
      ],
      [
        "cheese",
        35
      ],
      [
        "salsa",
        40
      ]
    ],
    "Mash drained beans with salsa. Spread on tortilla, add cheese, fold and toast on both sides."
  ],
  [
    "Salmon potato salad",
    "Lunch Dinner",
    25,
    5.5,
    [
      [
        "salmon",
        130
      ],
      [
        "potato",
        180
      ],
      [
        "green beans",
        100
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook potatoes until tender and steam beans. Flake cooked salmon over vegetables and dress with oil and lemon if available."
  ],
  [
    "Tomato spinach omelet",
    "Breakfast Lunch",
    12,
    2.1,
    [
      [
        "egg",
        150
      ],
      [
        "tomato",
        80
      ],
      [
        "spinach",
        40
      ],
      [
        "cheese",
        25
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Soften tomato and spinach in oil. Add beaten eggs and cook until set; fold over cheese."
  ],
  [
    "Chickpea tomato stew",
    "Lunch Dinner",
    20,
    2.3,
    [
      [
        "chickpeas",
        180
      ],
      [
        "tomato sauce",
        150
      ],
      [
        "spinach",
        60
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Simmer chickpeas in tomato sauce for 10 minutes. Stir in spinach until wilted and season to taste."
  ],
  [
    "Turkey black bean chili",
    "Lunch Dinner",
    30,
    3.8,
    [
      [
        "ground turkey",
        130
      ],
      [
        "black beans",
        130
      ],
      [
        "tomato sauce",
        150
      ]
    ],
    "Brown turkey until cooked through. Add beans and tomato sauce, season with chili powder if available and simmer 15 minutes."
  ],
  [
    "Tuna pasta salad",
    "Lunch Dinner",
    20,
    3.1,
    [
      [
        "tuna",
        100
      ],
      [
        "pasta",
        160
      ],
      [
        "peas",
        70
      ],
      [
        "greek yogurt",
        50
      ]
    ],
    "Cook pasta and peas, cool promptly, then toss with drained tuna and yogurt. Refrigerate until serving."
  ],
  [
    "Banana oat pancakes",
    "Breakfast",
    15,
    1.8,
    [
      [
        "banana",
        100
      ],
      [
        "egg",
        100
      ],
      [
        "oats",
        40
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Mash banana with eggs and oats. Spoon small pancakes into a lightly oiled pan and cook both sides until set."
  ],
  [
    "Chicken pesto-style spinach pasta",
    "Lunch Dinner",
    25,
    4.1,
    [
      [
        "chicken breast",
        140
      ],
      [
        "pasta",
        160
      ],
      [
        "spinach",
        70
      ],
      [
        "olive oil",
        10
      ],
      [
        "cheese",
        20
      ]
    ],
    "Cook pasta and chicken thoroughly. Finely chop spinach and toss with oil, cheese and warm pasta; add sliced chicken."
  ],
  [
    "Loaded broccoli potato",
    "Lunch Dinner",
    25,
    2.6,
    [
      [
        "potato",
        250
      ],
      [
        "broccoli",
        100
      ],
      [
        "cottage cheese",
        120
      ],
      [
        "cheese",
        20
      ]
    ],
    "Microwave or bake potato until tender. Split, fill with steamed broccoli and cottage cheese, and top with cheese."
  ],
  [
    "Black bean breakfast tacos",
    "Breakfast Lunch",
    15,
    2.5,
    [
      [
        "egg",
        100
      ],
      [
        "black beans",
        100
      ],
      [
        "tortilla",
        60
      ],
      [
        "salsa",
        40
      ]
    ],
    "Warm beans and tortillas. Scramble eggs until set and divide between tortillas with beans and salsa."
  ],
  [
    "Beef and broccoli stir-fry",
    "Lunch Dinner",
    20,
    5.2,
    [
      [
        "steak",
        130
      ],
      [
        "broccoli",
        150
      ],
      [
        "rice",
        150
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Slice steak thinly, stir-fry in oil until safely cooked, add broccoli and serve over cooked rice."
  ],
  [
    "Cottage cheese berry oats",
    "Breakfast",
    8,
    2.4,
    [
      [
        "cottage cheese",
        150
      ],
      [
        "oats",
        40
      ],
      [
        "berries",
        100
      ]
    ],
    "Cook oats with water, then top with cottage cheese and berries."
  ],
  [
    "Chicken tomato melt",
    "Lunch",
    15,
    3.4,
    [
      [
        "chicken breast",
        120
      ],
      [
        "bread",
        70
      ],
      [
        "tomato",
        60
      ],
      [
        "cheese",
        30
      ]
    ],
    "Layer cooked chicken, tomato and cheese on bread. Toast until hot and cheese melts."
  ],
  [
    "Chickpea salad sandwich",
    "Lunch",
    10,
    2.2,
    [
      [
        "chickpeas",
        140
      ],
      [
        "greek yogurt",
        40
      ],
      [
        "bread",
        70
      ],
      [
        "lettuce",
        30
      ]
    ],
    "Mash chickpeas with yogurt and seasoning. Spoon onto bread with lettuce."
  ],
  [
    "Turkey rice stuffed tomato",
    "Dinner",
    30,
    3.6,
    [
      [
        "ground turkey",
        120
      ],
      [
        "rice",
        120
      ],
      [
        "tomato",
        200
      ],
      [
        "cheese",
        25
      ]
    ],
    "Hollow tomatoes, mix cooked turkey and rice with chopped tomato centers, fill and bake until hot."
  ],
  [
    "Salmon and pea pasta",
    "Dinner",
    25,
    5.6,
    [
      [
        "salmon",
        130
      ],
      [
        "pasta",
        150
      ],
      [
        "peas",
        90
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook pasta and peas. Flake safely cooked salmon into pasta and toss with oil."
  ],
  [
    "Beef bean burrito",
    "Lunch Dinner",
    20,
    4.1,
    [
      [
        "ground beef",
        120
      ],
      [
        "black beans",
        100
      ],
      [
        "tortilla",
        70
      ],
      [
        "salsa",
        40
      ]
    ],
    "Brown beef thoroughly, warm beans, then roll both in a tortilla with salsa."
  ],
  [
    "Spinach egg toast",
    "Breakfast Lunch",
    10,
    2.0,
    [
      [
        "egg",
        100
      ],
      [
        "spinach",
        60
      ],
      [
        "bread",
        70
      ],
      [
        "olive oil",
        5
      ]
    ],
    "Wilt spinach in oil, cook eggs until set and serve on toast."
  ],
  [
    "Yogurt banana smoothie",
    "Breakfast",
    5,
    2.2,
    [
      [
        "greek yogurt",
        170
      ],
      [
        "banana",
        120
      ],
      [
        "milk",
        150
      ]
    ],
    "Blend yogurt, banana and milk until smooth."
  ],
  [
    "Tomato chickpea pasta",
    "Lunch Dinner",
    20,
    2.7,
    [
      [
        "chickpeas",
        120
      ],
      [
        "pasta",
        150
      ],
      [
        "tomato sauce",
        120
      ],
      [
        "spinach",
        40
      ]
    ],
    "Cook pasta. Simmer chickpeas in sauce, wilt spinach and toss with pasta."
  ]
];
