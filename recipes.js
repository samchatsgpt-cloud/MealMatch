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
  ],
  [
    "Chicken breast lemon herb plate",
    "Dinner",
    25,
    3.99,
    [
      [
        "chicken breast",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "asparagus",
        100
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        8
      ],
      [
        "oregano",
        2
      ]
    ],
    "Warm cooked quinoa. Season the protein with lemon and oregano and cook until safely done; saut\u00e9 asparagus in oil and serve together."
  ],
  [
    "Chicken thigh lemon herb plate",
    "Dinner",
    25,
    3.99,
    [
      [
        "chicken thigh",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "asparagus",
        100
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        8
      ],
      [
        "oregano",
        2
      ]
    ],
    "Warm cooked quinoa. Season the protein with lemon and oregano and cook until safely done; saut\u00e9 asparagus in oil and serve together."
  ],
  [
    "Pork loin lemon herb plate",
    "Dinner",
    25,
    3.99,
    [
      [
        "pork loin",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "asparagus",
        100
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        8
      ],
      [
        "oregano",
        2
      ]
    ],
    "Warm cooked quinoa. Season the protein with lemon and oregano and cook until safely done; saut\u00e9 asparagus in oil and serve together."
  ],
  [
    "Cod lemon herb plate",
    "Dinner",
    25,
    5.81,
    [
      [
        "cod",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "asparagus",
        100
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        8
      ],
      [
        "oregano",
        2
      ]
    ],
    "Warm cooked quinoa. Season the protein with lemon and oregano and cook until safely done; saut\u00e9 asparagus in oil and serve together."
  ],
  [
    "Salmon lemon herb plate",
    "Dinner",
    25,
    5.81,
    [
      [
        "salmon",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "asparagus",
        100
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        8
      ],
      [
        "oregano",
        2
      ]
    ],
    "Warm cooked quinoa. Season the protein with lemon and oregano and cook until safely done; saut\u00e9 asparagus in oil and serve together."
  ],
  [
    "Shrimp lemon herb plate",
    "Dinner",
    25,
    5.81,
    [
      [
        "shrimp",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "asparagus",
        100
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        8
      ],
      [
        "oregano",
        2
      ]
    ],
    "Warm cooked quinoa. Season the protein with lemon and oregano and cook until safely done; saut\u00e9 asparagus in oil and serve together."
  ],
  [
    "Tofu lemon herb plate",
    "Dinner",
    25,
    3.02,
    [
      [
        "tofu",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "asparagus",
        100
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        8
      ],
      [
        "oregano",
        2
      ]
    ],
    "Warm cooked quinoa. Season the protein with lemon and oregano and cook until safely done; saut\u00e9 asparagus in oil and serve together."
  ],
  [
    "Chicken breast greek pita",
    "Lunch Dinner",
    20,
    3.99,
    [
      [
        "chicken breast",
        130
      ],
      [
        "pita",
        75
      ],
      [
        "cucumber",
        60
      ],
      [
        "tomato",
        60
      ],
      [
        "feta",
        30
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "lemon juice",
        10
      ]
    ],
    "Warm pita. Cook protein if needed; slice and fill with cucumber, tomato, feta and yogurt mixed with lemon."
  ],
  [
    "Chicken thigh greek pita",
    "Lunch Dinner",
    20,
    3.99,
    [
      [
        "chicken thigh",
        130
      ],
      [
        "pita",
        75
      ],
      [
        "cucumber",
        60
      ],
      [
        "tomato",
        60
      ],
      [
        "feta",
        30
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "lemon juice",
        10
      ]
    ],
    "Warm pita. Cook protein if needed; slice and fill with cucumber, tomato, feta and yogurt mixed with lemon."
  ],
  [
    "Steak greek pita",
    "Lunch Dinner",
    20,
    5.81,
    [
      [
        "steak",
        130
      ],
      [
        "pita",
        75
      ],
      [
        "cucumber",
        60
      ],
      [
        "tomato",
        60
      ],
      [
        "feta",
        30
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "lemon juice",
        10
      ]
    ],
    "Warm pita. Cook protein if needed; slice and fill with cucumber, tomato, feta and yogurt mixed with lemon."
  ],
  [
    "Chickpeas greek pita",
    "Lunch Dinner",
    20,
    3.02,
    [
      [
        "chickpeas",
        130
      ],
      [
        "pita",
        75
      ],
      [
        "cucumber",
        60
      ],
      [
        "tomato",
        60
      ],
      [
        "feta",
        30
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "lemon juice",
        10
      ]
    ],
    "Warm pita. Cook protein if needed; slice and fill with cucumber, tomato, feta and yogurt mixed with lemon."
  ],
  [
    "White beans greek pita",
    "Lunch Dinner",
    20,
    3.02,
    [
      [
        "white beans",
        130
      ],
      [
        "pita",
        75
      ],
      [
        "cucumber",
        60
      ],
      [
        "tomato",
        60
      ],
      [
        "feta",
        30
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "lemon juice",
        10
      ]
    ],
    "Warm pita. Cook protein if needed; slice and fill with cucumber, tomato, feta and yogurt mixed with lemon."
  ],
  [
    "Tofu greek pita",
    "Lunch Dinner",
    20,
    3.02,
    [
      [
        "tofu",
        130
      ],
      [
        "pita",
        75
      ],
      [
        "cucumber",
        60
      ],
      [
        "tomato",
        60
      ],
      [
        "feta",
        30
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "lemon juice",
        10
      ]
    ],
    "Warm pita. Cook protein if needed; slice and fill with cucumber, tomato, feta and yogurt mixed with lemon."
  ],
  [
    "Chicken breast coconut curry",
    "Lunch Dinner",
    30,
    4.27,
    [
      [
        "chicken breast",
        130
      ],
      [
        "rice",
        150
      ],
      [
        "coconut milk",
        80
      ],
      [
        "bell pepper",
        80
      ],
      [
        "onion",
        40
      ],
      [
        "curry powder",
        5
      ]
    ],
    "Saut\u00e9 onion and pepper, stir in curry powder and coconut milk, then simmer protein until safely cooked. Serve over cooked rice."
  ],
  [
    "Chicken thigh coconut curry",
    "Lunch Dinner",
    30,
    4.27,
    [
      [
        "chicken thigh",
        130
      ],
      [
        "rice",
        150
      ],
      [
        "coconut milk",
        80
      ],
      [
        "bell pepper",
        80
      ],
      [
        "onion",
        40
      ],
      [
        "curry powder",
        5
      ]
    ],
    "Saut\u00e9 onion and pepper, stir in curry powder and coconut milk, then simmer protein until safely cooked. Serve over cooked rice."
  ],
  [
    "Shrimp coconut curry",
    "Lunch Dinner",
    30,
    6.09,
    [
      [
        "shrimp",
        130
      ],
      [
        "rice",
        150
      ],
      [
        "coconut milk",
        80
      ],
      [
        "bell pepper",
        80
      ],
      [
        "onion",
        40
      ],
      [
        "curry powder",
        5
      ]
    ],
    "Saut\u00e9 onion and pepper, stir in curry powder and coconut milk, then simmer protein until safely cooked. Serve over cooked rice."
  ],
  [
    "Cod coconut curry",
    "Lunch Dinner",
    30,
    6.09,
    [
      [
        "cod",
        130
      ],
      [
        "rice",
        150
      ],
      [
        "coconut milk",
        80
      ],
      [
        "bell pepper",
        80
      ],
      [
        "onion",
        40
      ],
      [
        "curry powder",
        5
      ]
    ],
    "Saut\u00e9 onion and pepper, stir in curry powder and coconut milk, then simmer protein until safely cooked. Serve over cooked rice."
  ],
  [
    "Tofu coconut curry",
    "Lunch Dinner",
    30,
    3.3,
    [
      [
        "tofu",
        130
      ],
      [
        "rice",
        150
      ],
      [
        "coconut milk",
        80
      ],
      [
        "bell pepper",
        80
      ],
      [
        "onion",
        40
      ],
      [
        "curry powder",
        5
      ]
    ],
    "Saut\u00e9 onion and pepper, stir in curry powder and coconut milk, then simmer protein until safely cooked. Serve over cooked rice."
  ],
  [
    "Chickpeas coconut curry",
    "Lunch Dinner",
    30,
    3.3,
    [
      [
        "chickpeas",
        130
      ],
      [
        "rice",
        150
      ],
      [
        "coconut milk",
        80
      ],
      [
        "bell pepper",
        80
      ],
      [
        "onion",
        40
      ],
      [
        "curry powder",
        5
      ]
    ],
    "Saut\u00e9 onion and pepper, stir in curry powder and coconut milk, then simmer protein until safely cooked. Serve over cooked rice."
  ],
  [
    "Lentils coconut curry",
    "Lunch Dinner",
    30,
    3.3,
    [
      [
        "lentils",
        130
      ],
      [
        "rice",
        150
      ],
      [
        "coconut milk",
        80
      ],
      [
        "bell pepper",
        80
      ],
      [
        "onion",
        40
      ],
      [
        "curry powder",
        5
      ]
    ],
    "Saut\u00e9 onion and pepper, stir in curry powder and coconut milk, then simmer protein until safely cooked. Serve over cooked rice."
  ],
  [
    "Chicken breast ginger stir-fry",
    "Lunch Dinner",
    20,
    4.16,
    [
      [
        "chicken breast",
        130
      ],
      [
        "rice noodles",
        160
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        60
      ],
      [
        "soy sauce",
        12
      ],
      [
        "ginger",
        5
      ],
      [
        "sesame oil",
        6
      ]
    ],
    "Prepare noodles. Stir-fry sliced protein until safely cooked, add vegetables, ginger and soy sauce, then toss with noodles."
  ],
  [
    "Pork loin ginger stir-fry",
    "Lunch Dinner",
    20,
    4.16,
    [
      [
        "pork loin",
        130
      ],
      [
        "rice noodles",
        160
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        60
      ],
      [
        "soy sauce",
        12
      ],
      [
        "ginger",
        5
      ],
      [
        "sesame oil",
        6
      ]
    ],
    "Prepare noodles. Stir-fry sliced protein until safely cooked, add vegetables, ginger and soy sauce, then toss with noodles."
  ],
  [
    "Steak ginger stir-fry",
    "Lunch Dinner",
    20,
    5.98,
    [
      [
        "steak",
        130
      ],
      [
        "rice noodles",
        160
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        60
      ],
      [
        "soy sauce",
        12
      ],
      [
        "ginger",
        5
      ],
      [
        "sesame oil",
        6
      ]
    ],
    "Prepare noodles. Stir-fry sliced protein until safely cooked, add vegetables, ginger and soy sauce, then toss with noodles."
  ],
  [
    "Shrimp ginger stir-fry",
    "Lunch Dinner",
    20,
    5.98,
    [
      [
        "shrimp",
        130
      ],
      [
        "rice noodles",
        160
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        60
      ],
      [
        "soy sauce",
        12
      ],
      [
        "ginger",
        5
      ],
      [
        "sesame oil",
        6
      ]
    ],
    "Prepare noodles. Stir-fry sliced protein until safely cooked, add vegetables, ginger and soy sauce, then toss with noodles."
  ],
  [
    "Tofu ginger stir-fry",
    "Lunch Dinner",
    20,
    3.19,
    [
      [
        "tofu",
        130
      ],
      [
        "rice noodles",
        160
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        60
      ],
      [
        "soy sauce",
        12
      ],
      [
        "ginger",
        5
      ],
      [
        "sesame oil",
        6
      ]
    ],
    "Prepare noodles. Stir-fry sliced protein until safely cooked, add vegetables, ginger and soy sauce, then toss with noodles."
  ],
  [
    "Edamame ginger stir-fry",
    "Lunch Dinner",
    20,
    3.19,
    [
      [
        "edamame",
        130
      ],
      [
        "rice noodles",
        160
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        60
      ],
      [
        "soy sauce",
        12
      ],
      [
        "ginger",
        5
      ],
      [
        "sesame oil",
        6
      ]
    ],
    "Prepare noodles. Stir-fry sliced protein until safely cooked, add vegetables, ginger and soy sauce, then toss with noodles."
  ],
  [
    "Chicken thigh roasted vegetable tray",
    "Dinner",
    40,
    4.06,
    [
      [
        "chicken thigh",
        130
      ],
      [
        "sweet potato",
        180
      ],
      [
        "cauliflower",
        100
      ],
      [
        "olive oil",
        10
      ],
      [
        "paprika",
        3
      ]
    ],
    "Roast diced vegetables with oil and paprika at 425\u00b0F until tender. Cook protein separately or add to tray with enough time to reach safe doneness."
  ],
  [
    "Chicken breast roasted vegetable tray",
    "Dinner",
    40,
    4.06,
    [
      [
        "chicken breast",
        130
      ],
      [
        "sweet potato",
        180
      ],
      [
        "cauliflower",
        100
      ],
      [
        "olive oil",
        10
      ],
      [
        "paprika",
        3
      ]
    ],
    "Roast diced vegetables with oil and paprika at 425\u00b0F until tender. Cook protein separately or add to tray with enough time to reach safe doneness."
  ],
  [
    "Pork loin roasted vegetable tray",
    "Dinner",
    40,
    4.06,
    [
      [
        "pork loin",
        130
      ],
      [
        "sweet potato",
        180
      ],
      [
        "cauliflower",
        100
      ],
      [
        "olive oil",
        10
      ],
      [
        "paprika",
        3
      ]
    ],
    "Roast diced vegetables with oil and paprika at 425\u00b0F until tender. Cook protein separately or add to tray with enough time to reach safe doneness."
  ],
  [
    "Salmon roasted vegetable tray",
    "Dinner",
    40,
    5.88,
    [
      [
        "salmon",
        130
      ],
      [
        "sweet potato",
        180
      ],
      [
        "cauliflower",
        100
      ],
      [
        "olive oil",
        10
      ],
      [
        "paprika",
        3
      ]
    ],
    "Roast diced vegetables with oil and paprika at 425\u00b0F until tender. Cook protein separately or add to tray with enough time to reach safe doneness."
  ],
  [
    "Cod roasted vegetable tray",
    "Dinner",
    40,
    5.88,
    [
      [
        "cod",
        130
      ],
      [
        "sweet potato",
        180
      ],
      [
        "cauliflower",
        100
      ],
      [
        "olive oil",
        10
      ],
      [
        "paprika",
        3
      ]
    ],
    "Roast diced vegetables with oil and paprika at 425\u00b0F until tender. Cook protein separately or add to tray with enough time to reach safe doneness."
  ],
  [
    "Tofu roasted vegetable tray",
    "Dinner",
    40,
    3.08,
    [
      [
        "tofu",
        130
      ],
      [
        "sweet potato",
        180
      ],
      [
        "cauliflower",
        100
      ],
      [
        "olive oil",
        10
      ],
      [
        "paprika",
        3
      ]
    ],
    "Roast diced vegetables with oil and paprika at 425\u00b0F until tender. Cook protein separately or add to tray with enough time to reach safe doneness."
  ],
  [
    "Chickpeas roasted vegetable tray",
    "Dinner",
    40,
    3.08,
    [
      [
        "chickpeas",
        130
      ],
      [
        "sweet potato",
        180
      ],
      [
        "cauliflower",
        100
      ],
      [
        "olive oil",
        10
      ],
      [
        "paprika",
        3
      ]
    ],
    "Roast diced vegetables with oil and paprika at 425\u00b0F until tender. Cook protein separately or add to tray with enough time to reach safe doneness."
  ],
  [
    "Chicken breast mediterranean grain salad",
    "Lunch Dinner",
    15,
    4.28,
    [
      [
        "chicken breast",
        130
      ],
      [
        "couscous",
        150
      ],
      [
        "cucumber",
        80
      ],
      [
        "tomato",
        80
      ],
      [
        "feta",
        25
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        7
      ]
    ],
    "Prepare couscous, cool slightly and toss with ready-to-eat protein, chopped vegetables, feta, lemon and oil."
  ],
  [
    "Tuna mediterranean grain salad",
    "Lunch Dinner",
    15,
    3.3,
    [
      [
        "tuna",
        130
      ],
      [
        "couscous",
        150
      ],
      [
        "cucumber",
        80
      ],
      [
        "tomato",
        80
      ],
      [
        "feta",
        25
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        7
      ]
    ],
    "Prepare couscous, cool slightly and toss with ready-to-eat protein, chopped vegetables, feta, lemon and oil."
  ],
  [
    "Chickpeas mediterranean grain salad",
    "Lunch Dinner",
    15,
    3.3,
    [
      [
        "chickpeas",
        130
      ],
      [
        "couscous",
        150
      ],
      [
        "cucumber",
        80
      ],
      [
        "tomato",
        80
      ],
      [
        "feta",
        25
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        7
      ]
    ],
    "Prepare couscous, cool slightly and toss with ready-to-eat protein, chopped vegetables, feta, lemon and oil."
  ],
  [
    "White beans mediterranean grain salad",
    "Lunch Dinner",
    15,
    3.3,
    [
      [
        "white beans",
        130
      ],
      [
        "couscous",
        150
      ],
      [
        "cucumber",
        80
      ],
      [
        "tomato",
        80
      ],
      [
        "feta",
        25
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        7
      ]
    ],
    "Prepare couscous, cool slightly and toss with ready-to-eat protein, chopped vegetables, feta, lemon and oil."
  ],
  [
    "Lentils mediterranean grain salad",
    "Lunch Dinner",
    15,
    3.3,
    [
      [
        "lentils",
        130
      ],
      [
        "couscous",
        150
      ],
      [
        "cucumber",
        80
      ],
      [
        "tomato",
        80
      ],
      [
        "feta",
        25
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        7
      ]
    ],
    "Prepare couscous, cool slightly and toss with ready-to-eat protein, chopped vegetables, feta, lemon and oil."
  ],
  [
    "Tofu mediterranean grain salad",
    "Lunch Dinner",
    15,
    3.3,
    [
      [
        "tofu",
        130
      ],
      [
        "couscous",
        150
      ],
      [
        "cucumber",
        80
      ],
      [
        "tomato",
        80
      ],
      [
        "feta",
        25
      ],
      [
        "lemon juice",
        15
      ],
      [
        "olive oil",
        7
      ]
    ],
    "Prepare couscous, cool slightly and toss with ready-to-eat protein, chopped vegetables, feta, lemon and oil."
  ],
  [
    "Ground beef burrito",
    "Lunch Dinner",
    20,
    4.19,
    [
      [
        "ground beef",
        130
      ],
      [
        "tortilla",
        75
      ],
      [
        "brown rice",
        100
      ],
      [
        "corn",
        60
      ],
      [
        "salsa",
        45
      ],
      [
        "avocado",
        50
      ]
    ],
    "Cook protein safely if needed. Warm tortilla and fill with cooked rice, protein, corn, salsa and avocado; roll tightly."
  ],
  [
    "Ground turkey burrito",
    "Lunch Dinner",
    20,
    4.19,
    [
      [
        "ground turkey",
        130
      ],
      [
        "tortilla",
        75
      ],
      [
        "brown rice",
        100
      ],
      [
        "corn",
        60
      ],
      [
        "salsa",
        45
      ],
      [
        "avocado",
        50
      ]
    ],
    "Cook protein safely if needed. Warm tortilla and fill with cooked rice, protein, corn, salsa and avocado; roll tightly."
  ],
  [
    "Chicken breast burrito",
    "Lunch Dinner",
    20,
    4.19,
    [
      [
        "chicken breast",
        130
      ],
      [
        "tortilla",
        75
      ],
      [
        "brown rice",
        100
      ],
      [
        "corn",
        60
      ],
      [
        "salsa",
        45
      ],
      [
        "avocado",
        50
      ]
    ],
    "Cook protein safely if needed. Warm tortilla and fill with cooked rice, protein, corn, salsa and avocado; roll tightly."
  ],
  [
    "Black beans burrito",
    "Lunch Dinner",
    20,
    3.21,
    [
      [
        "black beans",
        130
      ],
      [
        "tortilla",
        75
      ],
      [
        "brown rice",
        100
      ],
      [
        "corn",
        60
      ],
      [
        "salsa",
        45
      ],
      [
        "avocado",
        50
      ]
    ],
    "Cook protein safely if needed. Warm tortilla and fill with cooked rice, protein, corn, salsa and avocado; roll tightly."
  ],
  [
    "Pork loin burrito",
    "Lunch Dinner",
    20,
    4.19,
    [
      [
        "pork loin",
        130
      ],
      [
        "tortilla",
        75
      ],
      [
        "brown rice",
        100
      ],
      [
        "corn",
        60
      ],
      [
        "salsa",
        45
      ],
      [
        "avocado",
        50
      ]
    ],
    "Cook protein safely if needed. Warm tortilla and fill with cooked rice, protein, corn, salsa and avocado; roll tightly."
  ],
  [
    "Tofu burrito",
    "Lunch Dinner",
    20,
    3.21,
    [
      [
        "tofu",
        130
      ],
      [
        "tortilla",
        75
      ],
      [
        "brown rice",
        100
      ],
      [
        "corn",
        60
      ],
      [
        "salsa",
        45
      ],
      [
        "avocado",
        50
      ]
    ],
    "Cook protein safely if needed. Warm tortilla and fill with cooked rice, protein, corn, salsa and avocado; roll tightly."
  ],
  [
    "Ground beef tomato basil pasta",
    "Lunch Dinner",
    25,
    4.17,
    [
      [
        "ground beef",
        130
      ],
      [
        "pasta",
        180
      ],
      [
        "tomato sauce",
        120
      ],
      [
        "basil",
        5
      ],
      [
        "parmesan",
        15
      ],
      [
        "garlic",
        5
      ]
    ],
    "Cook pasta. Cook protein safely in a skillet with garlic, stir in sauce and simmer; toss with pasta and finish with basil and parmesan."
  ],
  [
    "Ground turkey tomato basil pasta",
    "Lunch Dinner",
    25,
    4.17,
    [
      [
        "ground turkey",
        130
      ],
      [
        "pasta",
        180
      ],
      [
        "tomato sauce",
        120
      ],
      [
        "basil",
        5
      ],
      [
        "parmesan",
        15
      ],
      [
        "garlic",
        5
      ]
    ],
    "Cook pasta. Cook protein safely in a skillet with garlic, stir in sauce and simmer; toss with pasta and finish with basil and parmesan."
  ],
  [
    "Chicken breast tomato basil pasta",
    "Lunch Dinner",
    25,
    4.17,
    [
      [
        "chicken breast",
        130
      ],
      [
        "pasta",
        180
      ],
      [
        "tomato sauce",
        120
      ],
      [
        "basil",
        5
      ],
      [
        "parmesan",
        15
      ],
      [
        "garlic",
        5
      ]
    ],
    "Cook pasta. Cook protein safely in a skillet with garlic, stir in sauce and simmer; toss with pasta and finish with basil and parmesan."
  ],
  [
    "Shrimp tomato basil pasta",
    "Lunch Dinner",
    25,
    5.99,
    [
      [
        "shrimp",
        130
      ],
      [
        "pasta",
        180
      ],
      [
        "tomato sauce",
        120
      ],
      [
        "basil",
        5
      ],
      [
        "parmesan",
        15
      ],
      [
        "garlic",
        5
      ]
    ],
    "Cook pasta. Cook protein safely in a skillet with garlic, stir in sauce and simmer; toss with pasta and finish with basil and parmesan."
  ],
  [
    "White beans tomato basil pasta",
    "Lunch Dinner",
    25,
    3.19,
    [
      [
        "white beans",
        130
      ],
      [
        "pasta",
        180
      ],
      [
        "tomato sauce",
        120
      ],
      [
        "basil",
        5
      ],
      [
        "parmesan",
        15
      ],
      [
        "garlic",
        5
      ]
    ],
    "Cook pasta. Cook protein safely in a skillet with garlic, stir in sauce and simmer; toss with pasta and finish with basil and parmesan."
  ],
  [
    "Lentils tomato basil pasta",
    "Lunch Dinner",
    25,
    3.19,
    [
      [
        "lentils",
        130
      ],
      [
        "pasta",
        180
      ],
      [
        "tomato sauce",
        120
      ],
      [
        "basil",
        5
      ],
      [
        "parmesan",
        15
      ],
      [
        "garlic",
        5
      ]
    ],
    "Cook pasta. Cook protein safely in a skillet with garlic, stir in sauce and simmer; toss with pasta and finish with basil and parmesan."
  ],
  [
    "Chicken breast pesto grain bowl",
    "Lunch Dinner",
    20,
    4.2,
    [
      [
        "chicken breast",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "zucchini",
        100
      ],
      [
        "pesto",
        25
      ],
      [
        "tomato",
        60
      ]
    ],
    "Cook protein safely, saut\u00e9 zucchini, and toss with cooked quinoa, pesto and chopped tomato."
  ],
  [
    "Shrimp pesto grain bowl",
    "Lunch Dinner",
    20,
    6.02,
    [
      [
        "shrimp",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "zucchini",
        100
      ],
      [
        "pesto",
        25
      ],
      [
        "tomato",
        60
      ]
    ],
    "Cook protein safely, saut\u00e9 zucchini, and toss with cooked quinoa, pesto and chopped tomato."
  ],
  [
    "Salmon pesto grain bowl",
    "Lunch Dinner",
    20,
    6.02,
    [
      [
        "salmon",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "zucchini",
        100
      ],
      [
        "pesto",
        25
      ],
      [
        "tomato",
        60
      ]
    ],
    "Cook protein safely, saut\u00e9 zucchini, and toss with cooked quinoa, pesto and chopped tomato."
  ],
  [
    "Tofu pesto grain bowl",
    "Lunch Dinner",
    20,
    3.23,
    [
      [
        "tofu",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "zucchini",
        100
      ],
      [
        "pesto",
        25
      ],
      [
        "tomato",
        60
      ]
    ],
    "Cook protein safely, saut\u00e9 zucchini, and toss with cooked quinoa, pesto and chopped tomato."
  ],
  [
    "White beans pesto grain bowl",
    "Lunch Dinner",
    20,
    3.23,
    [
      [
        "white beans",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "zucchini",
        100
      ],
      [
        "pesto",
        25
      ],
      [
        "tomato",
        60
      ]
    ],
    "Cook protein safely, saut\u00e9 zucchini, and toss with cooked quinoa, pesto and chopped tomato."
  ],
  [
    "Chickpeas pesto grain bowl",
    "Lunch Dinner",
    20,
    3.23,
    [
      [
        "chickpeas",
        130
      ],
      [
        "quinoa",
        150
      ],
      [
        "zucchini",
        100
      ],
      [
        "pesto",
        25
      ],
      [
        "tomato",
        60
      ]
    ],
    "Cook protein safely, saut\u00e9 zucchini, and toss with cooked quinoa, pesto and chopped tomato."
  ],
  [
    "Ground beef smoky bean chili",
    "Lunch Dinner",
    35,
    4.17,
    [
      [
        "ground beef",
        130
      ],
      [
        "kidney beans",
        120
      ],
      [
        "tomato sauce",
        150
      ],
      [
        "onion",
        50
      ],
      [
        "cumin",
        3
      ],
      [
        "paprika",
        3
      ]
    ],
    "Cook protein and onion, add beans, tomato sauce and spices, and simmer until hot and thick."
  ],
  [
    "Ground turkey smoky bean chili",
    "Lunch Dinner",
    35,
    4.17,
    [
      [
        "ground turkey",
        130
      ],
      [
        "kidney beans",
        120
      ],
      [
        "tomato sauce",
        150
      ],
      [
        "onion",
        50
      ],
      [
        "cumin",
        3
      ],
      [
        "paprika",
        3
      ]
    ],
    "Cook protein and onion, add beans, tomato sauce and spices, and simmer until hot and thick."
  ],
  [
    "Chicken breast smoky bean chili",
    "Lunch Dinner",
    35,
    4.17,
    [
      [
        "chicken breast",
        130
      ],
      [
        "kidney beans",
        120
      ],
      [
        "tomato sauce",
        150
      ],
      [
        "onion",
        50
      ],
      [
        "cumin",
        3
      ],
      [
        "paprika",
        3
      ]
    ],
    "Cook protein and onion, add beans, tomato sauce and spices, and simmer until hot and thick."
  ],
  [
    "Tofu smoky bean chili",
    "Lunch Dinner",
    35,
    3.2,
    [
      [
        "tofu",
        130
      ],
      [
        "kidney beans",
        120
      ],
      [
        "tomato sauce",
        150
      ],
      [
        "onion",
        50
      ],
      [
        "cumin",
        3
      ],
      [
        "paprika",
        3
      ]
    ],
    "Cook protein and onion, add beans, tomato sauce and spices, and simmer until hot and thick."
  ],
  [
    "Lentils smoky bean chili",
    "Lunch Dinner",
    35,
    3.2,
    [
      [
        "lentils",
        130
      ],
      [
        "kidney beans",
        120
      ],
      [
        "tomato sauce",
        150
      ],
      [
        "onion",
        50
      ],
      [
        "cumin",
        3
      ],
      [
        "paprika",
        3
      ]
    ],
    "Cook protein and onion, add beans, tomato sauce and spices, and simmer until hot and thick."
  ],
  [
    "Chicken breast crunchy slaw wrap",
    "Lunch",
    15,
    3.9,
    [
      [
        "chicken breast",
        130
      ],
      [
        "tortilla",
        70
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        50
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "mustard",
        8
      ]
    ],
    "Mix shredded cabbage and carrot with yogurt and mustard. Add ready-to-eat protein and roll in tortilla."
  ],
  [
    "Tuna crunchy slaw wrap",
    "Lunch",
    15,
    2.92,
    [
      [
        "tuna",
        130
      ],
      [
        "tortilla",
        70
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        50
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "mustard",
        8
      ]
    ],
    "Mix shredded cabbage and carrot with yogurt and mustard. Add ready-to-eat protein and roll in tortilla."
  ],
  [
    "Shrimp crunchy slaw wrap",
    "Lunch",
    15,
    5.72,
    [
      [
        "shrimp",
        130
      ],
      [
        "tortilla",
        70
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        50
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "mustard",
        8
      ]
    ],
    "Mix shredded cabbage and carrot with yogurt and mustard. Add ready-to-eat protein and roll in tortilla."
  ],
  [
    "Tofu crunchy slaw wrap",
    "Lunch",
    15,
    2.92,
    [
      [
        "tofu",
        130
      ],
      [
        "tortilla",
        70
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        50
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "mustard",
        8
      ]
    ],
    "Mix shredded cabbage and carrot with yogurt and mustard. Add ready-to-eat protein and roll in tortilla."
  ],
  [
    "Chickpeas crunchy slaw wrap",
    "Lunch",
    15,
    2.92,
    [
      [
        "chickpeas",
        130
      ],
      [
        "tortilla",
        70
      ],
      [
        "cabbage",
        80
      ],
      [
        "carrot",
        50
      ],
      [
        "plain yogurt",
        40
      ],
      [
        "mustard",
        8
      ]
    ],
    "Mix shredded cabbage and carrot with yogurt and mustard. Add ready-to-eat protein and roll in tortilla."
  ],
  [
    "Steak balsamic vegetable salad",
    "Lunch Dinner",
    20,
    5.56,
    [
      [
        "steak",
        130
      ],
      [
        "arugula",
        50
      ],
      [
        "beets",
        100
      ],
      [
        "feta",
        30
      ],
      [
        "balsamic vinegar",
        15
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook protein safely if needed. Toss arugula and cooked beets with feta, vinegar and oil; top with protein."
  ],
  [
    "Chicken breast balsamic vegetable salad",
    "Lunch Dinner",
    20,
    3.74,
    [
      [
        "chicken breast",
        130
      ],
      [
        "arugula",
        50
      ],
      [
        "beets",
        100
      ],
      [
        "feta",
        30
      ],
      [
        "balsamic vinegar",
        15
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook protein safely if needed. Toss arugula and cooked beets with feta, vinegar and oil; top with protein."
  ],
  [
    "Salmon balsamic vegetable salad",
    "Lunch Dinner",
    20,
    5.56,
    [
      [
        "salmon",
        130
      ],
      [
        "arugula",
        50
      ],
      [
        "beets",
        100
      ],
      [
        "feta",
        30
      ],
      [
        "balsamic vinegar",
        15
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook protein safely if needed. Toss arugula and cooked beets with feta, vinegar and oil; top with protein."
  ],
  [
    "Tofu balsamic vegetable salad",
    "Lunch Dinner",
    20,
    2.77,
    [
      [
        "tofu",
        130
      ],
      [
        "arugula",
        50
      ],
      [
        "beets",
        100
      ],
      [
        "feta",
        30
      ],
      [
        "balsamic vinegar",
        15
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook protein safely if needed. Toss arugula and cooked beets with feta, vinegar and oil; top with protein."
  ],
  [
    "Lentils balsamic vegetable salad",
    "Lunch Dinner",
    20,
    2.77,
    [
      [
        "lentils",
        130
      ],
      [
        "arugula",
        50
      ],
      [
        "beets",
        100
      ],
      [
        "feta",
        30
      ],
      [
        "balsamic vinegar",
        15
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook protein safely if needed. Toss arugula and cooked beets with feta, vinegar and oil; top with protein."
  ],
  [
    "White beans balsamic vegetable salad",
    "Lunch Dinner",
    20,
    2.77,
    [
      [
        "white beans",
        130
      ],
      [
        "arugula",
        50
      ],
      [
        "beets",
        100
      ],
      [
        "feta",
        30
      ],
      [
        "balsamic vinegar",
        15
      ],
      [
        "olive oil",
        8
      ]
    ],
    "Cook protein safely if needed. Toss arugula and cooked beets with feta, vinegar and oil; top with protein."
  ],
  [
    "Steak mushroom skillet",
    "Dinner",
    25,
    6.12,
    [
      [
        "steak",
        130
      ],
      [
        "mushrooms",
        120
      ],
      [
        "onion",
        50
      ],
      [
        "potato",
        180
      ],
      [
        "butter",
        8
      ],
      [
        "garlic",
        5
      ]
    ],
    "Saut\u00e9 mushrooms and onion in butter, add cooked diced potatoes and garlic. Cook protein safely and serve with skillet vegetables."
  ],
  [
    "Pork loin mushroom skillet",
    "Dinner",
    25,
    4.3,
    [
      [
        "pork loin",
        130
      ],
      [
        "mushrooms",
        120
      ],
      [
        "onion",
        50
      ],
      [
        "potato",
        180
      ],
      [
        "butter",
        8
      ],
      [
        "garlic",
        5
      ]
    ],
    "Saut\u00e9 mushrooms and onion in butter, add cooked diced potatoes and garlic. Cook protein safely and serve with skillet vegetables."
  ],
  [
    "Chicken breast mushroom skillet",
    "Dinner",
    25,
    4.3,
    [
      [
        "chicken breast",
        130
      ],
      [
        "mushrooms",
        120
      ],
      [
        "onion",
        50
      ],
      [
        "potato",
        180
      ],
      [
        "butter",
        8
      ],
      [
        "garlic",
        5
      ]
    ],
    "Saut\u00e9 mushrooms and onion in butter, add cooked diced potatoes and garlic. Cook protein safely and serve with skillet vegetables."
  ],
  [
    "Chicken thigh mushroom skillet",
    "Dinner",
    25,
    4.3,
    [
      [
        "chicken thigh",
        130
      ],
      [
        "mushrooms",
        120
      ],
      [
        "onion",
        50
      ],
      [
        "potato",
        180
      ],
      [
        "butter",
        8
      ],
      [
        "garlic",
        5
      ]
    ],
    "Saut\u00e9 mushrooms and onion in butter, add cooked diced potatoes and garlic. Cook protein safely and serve with skillet vegetables."
  ],
  [
    "Tofu mushroom skillet",
    "Dinner",
    25,
    3.33,
    [
      [
        "tofu",
        130
      ],
      [
        "mushrooms",
        120
      ],
      [
        "onion",
        50
      ],
      [
        "potato",
        180
      ],
      [
        "butter",
        8
      ],
      [
        "garlic",
        5
      ]
    ],
    "Saut\u00e9 mushrooms and onion in butter, add cooked diced potatoes and garlic. Cook protein safely and serve with skillet vegetables."
  ],
  [
    "Egg hummus toast",
    "Breakfast Lunch",
    10,
    2.74,
    [
      [
        "egg",
        130
      ],
      [
        "whole wheat bread",
        80
      ],
      [
        "hummus",
        45
      ],
      [
        "cucumber",
        70
      ],
      [
        "paprika",
        2
      ]
    ],
    "Toast bread, spread hummus and top with ready-to-eat protein and sliced cucumber; sprinkle paprika."
  ],
  [
    "Chickpeas hummus toast",
    "Breakfast Lunch",
    10,
    2.74,
    [
      [
        "chickpeas",
        130
      ],
      [
        "whole wheat bread",
        80
      ],
      [
        "hummus",
        45
      ],
      [
        "cucumber",
        70
      ],
      [
        "paprika",
        2
      ]
    ],
    "Toast bread, spread hummus and top with ready-to-eat protein and sliced cucumber; sprinkle paprika."
  ],
  [
    "Tuna hummus toast",
    "Breakfast Lunch",
    10,
    2.74,
    [
      [
        "tuna",
        130
      ],
      [
        "whole wheat bread",
        80
      ],
      [
        "hummus",
        45
      ],
      [
        "cucumber",
        70
      ],
      [
        "paprika",
        2
      ]
    ],
    "Toast bread, spread hummus and top with ready-to-eat protein and sliced cucumber; sprinkle paprika."
  ],
  [
    "Tofu hummus toast",
    "Breakfast Lunch",
    10,
    2.74,
    [
      [
        "tofu",
        130
      ],
      [
        "whole wheat bread",
        80
      ],
      [
        "hummus",
        45
      ],
      [
        "cucumber",
        70
      ],
      [
        "paprika",
        2
      ]
    ],
    "Toast bread, spread hummus and top with ready-to-eat protein and sliced cucumber; sprinkle paprika."
  ],
  [
    "Apple fruit yogurt oats",
    "Breakfast",
    8,
    2.74,
    [
      [
        "apple",
        100
      ],
      [
        "oats",
        45
      ],
      [
        "greek yogurt",
        170
      ],
      [
        "chia seeds",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Cook oats in water or soak overnight in yogurt with water as needed. Top with yogurt, chopped fruit, chia and cinnamon."
  ],
  [
    "Pear fruit yogurt oats",
    "Breakfast",
    8,
    2.74,
    [
      [
        "pear",
        100
      ],
      [
        "oats",
        45
      ],
      [
        "greek yogurt",
        170
      ],
      [
        "chia seeds",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Cook oats in water or soak overnight in yogurt with water as needed. Top with yogurt, chopped fruit, chia and cinnamon."
  ],
  [
    "Strawberries fruit yogurt oats",
    "Breakfast",
    8,
    2.74,
    [
      [
        "strawberries",
        100
      ],
      [
        "oats",
        45
      ],
      [
        "greek yogurt",
        170
      ],
      [
        "chia seeds",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Cook oats in water or soak overnight in yogurt with water as needed. Top with yogurt, chopped fruit, chia and cinnamon."
  ],
  [
    "Blueberries fruit yogurt oats",
    "Breakfast",
    8,
    2.74,
    [
      [
        "blueberries",
        100
      ],
      [
        "oats",
        45
      ],
      [
        "greek yogurt",
        170
      ],
      [
        "chia seeds",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Cook oats in water or soak overnight in yogurt with water as needed. Top with yogurt, chopped fruit, chia and cinnamon."
  ],
  [
    "Banana fruit yogurt oats",
    "Breakfast",
    8,
    2.74,
    [
      [
        "banana",
        100
      ],
      [
        "oats",
        45
      ],
      [
        "greek yogurt",
        170
      ],
      [
        "chia seeds",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Cook oats in water or soak overnight in yogurt with water as needed. Top with yogurt, chopped fruit, chia and cinnamon."
  ],
  [
    "Apple fruit cottage cheese toast",
    "Breakfast",
    8,
    2.79,
    [
      [
        "apple",
        100
      ],
      [
        "sourdough bread",
        80
      ],
      [
        "cottage cheese",
        150
      ],
      [
        "honey",
        10
      ]
    ],
    "Toast bread, spread cottage cheese and top with sliced fruit and honey."
  ],
  [
    "Pear fruit cottage cheese toast",
    "Breakfast",
    8,
    2.79,
    [
      [
        "pear",
        100
      ],
      [
        "sourdough bread",
        80
      ],
      [
        "cottage cheese",
        150
      ],
      [
        "honey",
        10
      ]
    ],
    "Toast bread, spread cottage cheese and top with sliced fruit and honey."
  ],
  [
    "Strawberries fruit cottage cheese toast",
    "Breakfast",
    8,
    2.79,
    [
      [
        "strawberries",
        100
      ],
      [
        "sourdough bread",
        80
      ],
      [
        "cottage cheese",
        150
      ],
      [
        "honey",
        10
      ]
    ],
    "Toast bread, spread cottage cheese and top with sliced fruit and honey."
  ],
  [
    "Blueberries fruit cottage cheese toast",
    "Breakfast",
    8,
    2.79,
    [
      [
        "blueberries",
        100
      ],
      [
        "sourdough bread",
        80
      ],
      [
        "cottage cheese",
        150
      ],
      [
        "honey",
        10
      ]
    ],
    "Toast bread, spread cottage cheese and top with sliced fruit and honey."
  ],
  [
    "Banana fruit cottage cheese toast",
    "Breakfast",
    8,
    2.79,
    [
      [
        "banana",
        100
      ],
      [
        "sourdough bread",
        80
      ],
      [
        "cottage cheese",
        150
      ],
      [
        "honey",
        10
      ]
    ],
    "Toast bread, spread cottage cheese and top with sliced fruit and honey."
  ],
  [
    "Mushrooms breakfast scramble",
    "Breakfast",
    15,
    2.83,
    [
      [
        "mushrooms",
        100
      ],
      [
        "egg",
        150
      ],
      [
        "whole wheat bread",
        70
      ],
      [
        "olive oil",
        5
      ],
      [
        "feta",
        25
      ]
    ],
    "Saut\u00e9 chopped vegetable in oil, add beaten eggs and cook until set. Top with feta and serve with toast."
  ],
  [
    "Bell pepper breakfast scramble",
    "Breakfast",
    15,
    2.83,
    [
      [
        "bell pepper",
        100
      ],
      [
        "egg",
        150
      ],
      [
        "whole wheat bread",
        70
      ],
      [
        "olive oil",
        5
      ],
      [
        "feta",
        25
      ]
    ],
    "Saut\u00e9 chopped vegetable in oil, add beaten eggs and cook until set. Top with feta and serve with toast."
  ],
  [
    "Zucchini breakfast scramble",
    "Breakfast",
    15,
    2.83,
    [
      [
        "zucchini",
        100
      ],
      [
        "egg",
        150
      ],
      [
        "whole wheat bread",
        70
      ],
      [
        "olive oil",
        5
      ],
      [
        "feta",
        25
      ]
    ],
    "Saut\u00e9 chopped vegetable in oil, add beaten eggs and cook until set. Top with feta and serve with toast."
  ],
  [
    "Spinach breakfast scramble",
    "Breakfast",
    15,
    2.83,
    [
      [
        "spinach",
        100
      ],
      [
        "egg",
        150
      ],
      [
        "whole wheat bread",
        70
      ],
      [
        "olive oil",
        5
      ],
      [
        "feta",
        25
      ]
    ],
    "Saut\u00e9 chopped vegetable in oil, add beaten eggs and cook until set. Top with feta and serve with toast."
  ],
  [
    "Asparagus breakfast scramble",
    "Breakfast",
    15,
    2.83,
    [
      [
        "asparagus",
        100
      ],
      [
        "egg",
        150
      ],
      [
        "whole wheat bread",
        70
      ],
      [
        "olive oil",
        5
      ],
      [
        "feta",
        25
      ]
    ],
    "Saut\u00e9 chopped vegetable in oil, add beaten eggs and cook until set. Top with feta and serve with toast."
  ],
  [
    "Strawberries fruit and seed smoothie",
    "Breakfast",
    5,
    3.21,
    [
      [
        "strawberries",
        100
      ],
      [
        "milk",
        200
      ],
      [
        "greek yogurt",
        120
      ],
      [
        "sunflower seeds",
        15
      ],
      [
        "oats",
        25
      ]
    ],
    "Blend fruit, milk, yogurt, seeds and oats until smooth; add water to adjust thickness."
  ],
  [
    "Blueberries fruit and seed smoothie",
    "Breakfast",
    5,
    3.21,
    [
      [
        "blueberries",
        100
      ],
      [
        "milk",
        200
      ],
      [
        "greek yogurt",
        120
      ],
      [
        "sunflower seeds",
        15
      ],
      [
        "oats",
        25
      ]
    ],
    "Blend fruit, milk, yogurt, seeds and oats until smooth; add water to adjust thickness."
  ],
  [
    "Banana fruit and seed smoothie",
    "Breakfast",
    5,
    3.21,
    [
      [
        "banana",
        100
      ],
      [
        "milk",
        200
      ],
      [
        "greek yogurt",
        120
      ],
      [
        "sunflower seeds",
        15
      ],
      [
        "oats",
        25
      ]
    ],
    "Blend fruit, milk, yogurt, seeds and oats until smooth; add water to adjust thickness."
  ],
  [
    "Pear fruit and seed smoothie",
    "Breakfast",
    5,
    3.21,
    [
      [
        "pear",
        100
      ],
      [
        "milk",
        200
      ],
      [
        "greek yogurt",
        120
      ],
      [
        "sunflower seeds",
        15
      ],
      [
        "oats",
        25
      ]
    ],
    "Blend fruit, milk, yogurt, seeds and oats until smooth; add water to adjust thickness."
  ],
  [
    "Apple warm spiced breakfast bowl",
    "Breakfast",
    10,
    2.88,
    [
      [
        "apple",
        100
      ],
      [
        "oats",
        60
      ],
      [
        "milk",
        180
      ],
      [
        "walnuts",
        15
      ],
      [
        "maple syrup",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Simmer oats in milk with chopped fruit or cooked pumpkin and cinnamon; top with walnuts and maple syrup."
  ],
  [
    "Pear warm spiced breakfast bowl",
    "Breakfast",
    10,
    2.88,
    [
      [
        "pear",
        100
      ],
      [
        "oats",
        60
      ],
      [
        "milk",
        180
      ],
      [
        "walnuts",
        15
      ],
      [
        "maple syrup",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Simmer oats in milk with chopped fruit or cooked pumpkin and cinnamon; top with walnuts and maple syrup."
  ],
  [
    "Banana warm spiced breakfast bowl",
    "Breakfast",
    10,
    2.88,
    [
      [
        "banana",
        100
      ],
      [
        "oats",
        60
      ],
      [
        "milk",
        180
      ],
      [
        "walnuts",
        15
      ],
      [
        "maple syrup",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Simmer oats in milk with chopped fruit or cooked pumpkin and cinnamon; top with walnuts and maple syrup."
  ],
  [
    "Pumpkin warm spiced breakfast bowl",
    "Breakfast",
    10,
    2.88,
    [
      [
        "pumpkin",
        100
      ],
      [
        "oats",
        60
      ],
      [
        "milk",
        180
      ],
      [
        "walnuts",
        15
      ],
      [
        "maple syrup",
        10
      ],
      [
        "cinnamon",
        2
      ]
    ],
    "Simmer oats in milk with chopped fruit or cooked pumpkin and cinnamon; top with walnuts and maple syrup."
  ],
  [
    "Salmon avocado rice bowl",
    "Lunch Dinner",
    15,
    5.9,
    [
      [
        "salmon",
        130
      ],
      [
        "brown rice",
        150
      ],
      [
        "avocado",
        60
      ],
      [
        "cucumber",
        70
      ],
      [
        "lime juice",
        15
      ],
      [
        "hot sauce",
        5
      ]
    ],
    "Warm cooked rice and top with ready-to-eat protein, avocado and cucumber. Finish with lime and hot sauce."
  ],
  [
    "Tuna avocado rice bowl",
    "Lunch Dinner",
    15,
    3.1,
    [
      [
        "tuna",
        130
      ],
      [
        "brown rice",
        150
      ],
      [
        "avocado",
        60
      ],
      [
        "cucumber",
        70
      ],
      [
        "lime juice",
        15
      ],
      [
        "hot sauce",
        5
      ]
    ],
    "Warm cooked rice and top with ready-to-eat protein, avocado and cucumber. Finish with lime and hot sauce."
  ],
  [
    "Shrimp avocado rice bowl",
    "Lunch Dinner",
    15,
    5.9,
    [
      [
        "shrimp",
        130
      ],
      [
        "brown rice",
        150
      ],
      [
        "avocado",
        60
      ],
      [
        "cucumber",
        70
      ],
      [
        "lime juice",
        15
      ],
      [
        "hot sauce",
        5
      ]
    ],
    "Warm cooked rice and top with ready-to-eat protein, avocado and cucumber. Finish with lime and hot sauce."
  ],
  [
    "Tofu avocado rice bowl",
    "Lunch Dinner",
    15,
    3.1,
    [
      [
        "tofu",
        130
      ],
      [
        "brown rice",
        150
      ],
      [
        "avocado",
        60
      ],
      [
        "cucumber",
        70
      ],
      [
        "lime juice",
        15
      ],
      [
        "hot sauce",
        5
      ]
    ],
    "Warm cooked rice and top with ready-to-eat protein, avocado and cucumber. Finish with lime and hot sauce."
  ],
  [
    "Edamame avocado rice bowl",
    "Lunch Dinner",
    15,
    3.1,
    [
      [
        "edamame",
        130
      ],
      [
        "brown rice",
        150
      ],
      [
        "avocado",
        60
      ],
      [
        "cucumber",
        70
      ],
      [
        "lime juice",
        15
      ],
      [
        "hot sauce",
        5
      ]
    ],
    "Warm cooked rice and top with ready-to-eat protein, avocado and cucumber. Finish with lime and hot sauce."
  ],
  [
    "Black beans avocado rice bowl",
    "Lunch Dinner",
    15,
    3.1,
    [
      [
        "black beans",
        130
      ],
      [
        "brown rice",
        150
      ],
      [
        "avocado",
        60
      ],
      [
        "cucumber",
        70
      ],
      [
        "lime juice",
        15
      ],
      [
        "hot sauce",
        5
      ]
    ],
    "Warm cooked rice and top with ready-to-eat protein, avocado and cucumber. Finish with lime and hot sauce."
  ]
];
