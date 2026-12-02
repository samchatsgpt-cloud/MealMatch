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
  ]
];
