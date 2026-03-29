var meals = [
  {
    image:
      "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: "356 reviews",
    prep_time: "10 min",
    cook_time: "15 min",
    servings: "2 people",
    preparing: "Easy",
    meal_type: "Seafood",
    meal_name: "Shrimp Scampi",
    meal_description: "Garlicky shrimp in white wine butter sauce",
    ingredients: {
      ingredient1: "400g large shrimp, peeled",
      ingredient2: "300g linguine pasta",
      ingredient3: "6 cloves garlic, minced",
      ingredient4: "1/2 cup white wine",
      ingredient5: "4 tablespoons butter",
      ingredient6: "2 tablespoons olive oil",
      ingredient7: "Fresh parsley, chopped",
      ingredient8: "Lemon juice and zest",
      ingredient9: "Red pepper flakes",
    },
    instructions: {
      instruction1:
        "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      instruction2:
        "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      instruction3:
        "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      instruction4:
        "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      instruction5:
        "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      instruction6: "Garnish with parsley, lemon zest, and serve immediately.",
    },
    Nutrition: {
      Calories: "520 kcal",
      Protein: "36g",
      Carbohydrates: "54g",
      Fat: "18g",
      Fiber: "3g",
      Sodium: "620mg",
    },
    cheifs_tips: {
      tip1: "Don't overcook shrimp - they cook very quickly",
      tip2: "Use good quality white wine for best flavor",
      tip3: "Toss pasta in sauce for maximum flavor absorption",
      tip4: "Add extra lemon for bright, fresh taste",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop",
    rating: 4.5,
    reviews: "189 reviews",
    prep_time: "10 min",
    cook_time: "5 min",
    servings: "2 people",
    preparing: "Easy",
    meal_type: "Italian",
    meal_name: "Caprese Sandwich",
    meal_description:
      "Fresh Italian sandwich with mozzarella, tomato, and basil",
    ingredients: {
      ingredient1: "1 ciabatta bread",
      ingredient2: "200g fresh mozzarella, sliced",
      ingredient3: "2 large tomatoes, sliced",
      ingredient4: "Fresh basil leaves",
      ingredient5: "3 tablespoons pesto",
      ingredient6: "2 tablespoons balsamic glaze",
      ingredient7: "Olive oil",
      ingredient8: "Salt and pepper",
    },
    instructions: {
      instruction1: "Slice ciabatta bread in half horizontally.",
      instruction2: "Toast bread lightly until just crispy.",
      instruction3: "Spread pesto on both sides of bread.",
      instruction4:
        "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      instruction5:
        "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      instruction6: "Close sandwich, cut in half, and serve immediately.",
    },
    Nutrition: {
      Calories: "480 kcal",
      Protein: "22g",
      Carbohydrates: "48g",
      Fat: "22g",
      Fiber: "3g",
      Sodium: "680mg",
    },
    cheifs_tips: {
      tip1: "Use ripe, in-season tomatoes for best flavor",
      tip2: "Buffalo mozzarella is traditional but harder to slice",
      tip3: "Toast bread lightly - not too crispy",
      tip4: "Add prosciutto or salami for a heartier sandwich",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: "234 reviews",
    prep_time: "15 min",
    cook_time: "20 min",
    servings: "4 people",
    preparing: "Easy",
    meal_type: "Italian",
    meal_name: "Creamy Spaghetti Carbonara",
    meal_description:
      "A classic Italian pasta dish with eggs, cheese, and pancetta",
    ingredients: {
      ingredient1: "400g spaghetti pasta",
      ingredient2: "200g pancetta or guanciale, diced",
      ingredient3: "4 large eggs",
      ingredient4: "100g Pecorino Romano cheese, grated",
      ingredient5: "50g Parmesan cheese, grated",
      ingredient6: "Freshly ground black pepper",
      ingredient7: "Salt for pasta water",
    },
    instructions: {
      instruction1:
        "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      instruction2:
        "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      instruction3:
        "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      instruction4:
        "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      instruction5:
        "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      instruction6:
        "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    },
    Nutrition: {
      Calories: "520 kcal",
      Protein: "28g",
      Carbohydrates: "62g",
      Fat: "18g",
      Fiber: "3g",
      Sodium: "680mg",
    },
    cheifs_tips: {
      tip1: "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      tip2: "Reserve extra pasta water - it's the secret to perfect creaminess",
      tip3: "Freshly grated cheese makes all the difference in flavor",
      tip4: "Never add cream - authentic carbonara is made with eggs only",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    reviews: "389 reviews",
    prep_time: "20 min",
    cook_time: "30 min",
    servings: "4 people",
    preparing: "Intermediate",
    meal_type: "Asian",
    meal_name: "Chicken Tikka Masala",
    meal_description: "Rich and creamy Indian curry with tender chicken pieces",
    extended_Prep_Time:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: {
      ingredient1: "600g chicken breast, cubed",
      ingredient2: "1 cup plain yogurt",
      ingredient3: "2 tablespoons tikka masala paste",
      ingredient4: "400ml coconut cream",
      ingredient5: "1 onion, diced",
      ingredient6: "4 cloves garlic, minced",
      ingredient7: "2 tablespoons ginger, grated",
      ingredient8: "400g canned tomatoes",
      ingredient9: "Fresh cilantro for garnish",
    },
    instructions: {
      instruction1:
        "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      instruction2:
        "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      instruction3:
        "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      instruction4:
        "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      instruction5:
        "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      instruction6:
        "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    },
    Nutrition: {
      Calories: "450 kcal",
      Protein: "38g",
      Carbohydrates: "24g",
      Fat: "22g",
      Fiber: "4g",
      Sodium: "760mg",
    },
    cheifs_tips: {
      tip1: "Marinate chicken overnight for deeper flavor",
      tip2: "Use full-fat coconut cream for richest sauce",
      tip3: "Adjust spice level by varying the tikka paste amount",
      tip4: "Serve with naan bread and basmati rice",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: "356 reviews ",
    prep_time: "10 min",
    cook_time: "15 min",
    servings: "2 people",
    preparing: "Easy",
    meal_type: "American",
    meal_name: "BBQ Pulled Pork",
    meal_description: "Garlicky shrimp in white wine butter sauce",
    ingredients: {
      ingredient1: "400g large shrimp, peeled",
      ingredient2: "300g linguine pasta",
      ingredient3: "6 cloves garlic, minced",
      ingredient4: "1/2 cup white wine",
      ingredient5: "4 tablespoons butter",
      ingredient6: "2 tablespoons olive oil",
      ingredient7: "Fresh parsley, chopped",
      ingredient8: "Lemon juice and zest",
      ingredient9: "Red pepper flakes",
    },
    instructions: {
      instruction1:
        "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      instruction2:
        "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      instruction3:
        "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      instruction4:
        "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      instruction5:
        "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      instruction6: "Garnish with parsley, lemon zest, and serve immediately.",
    },
    Nutrition: {
      Calories: "520 kcal",
      Protein: "36g",
      Carbohydrates: "54g",
      Fat: "18g",
      Fiber: "3g",
      Sodium: "620mg",
    },
    cheifs_tips: {
      tip1: "Don't overcook shrimp - they cook very quickly",
      tip2: "Use good quality white wine for best flavor",
      tip3: "Toss pasta in sauce for maximum flavor absorption",
      tip4: "Add extra lemon for bright, fresh taste",
    },
  },
  {
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    reviews: "289 reviews ",
    prep_time: "20 min",
    cook_time: "30 min",
    servings: "4 people",
    preparing: "Easy",
    meal_type: "Asian",
    meal_name: "Vegetable Curry",
    meal_description: "Hearty vegetarian curry with coconut milk",
    extended_Prep_Time:
      "This recipe requires more than 45 minutes to prepare. Plan accordingly!",
    ingredients: {
      ingredient1: "2 potatoes, cubed",
      ingredient2: "1 cauliflower, florets",
      ingredient3: "2 carrots, sliced",
      ingredient4: "1 can chickpeas",
      ingredient5: "400ml coconut milk",
      ingredient6: "3 tablespoons curry powder",
    },
    instructions: {
      instruction1:
        "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      instruction2: "Add potatoes and carrots, cook for 5 minutes.",
      instruction3: "Pour in coconut milk and 1 cup water. Bring to simmer.",
      instruction4:
        "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
    },
    Nutrition: {
      Calories: "520 kcal",
      Protein: "36g",
      Carbohydrates: "54g",
      Fat: "18g",
      Fiber: "3g",
      Sodium: "620mg",
    },
    cheifs_tips: {
      tip1: "Add vegetables in order of cooking time needed",
      tip2: "Adjust curry powder amount to taste",
      tip3: "Use full-fat coconut milk for creamier curry",
      tip4: "Add protein like tofu or paneer if desired",
    },
  },
];


let icons = {
  Calories: '<i class="fa-solid fa-fire"></i>',
  Protein: '<i class="fa-solid fa-dumbbell"></i>',
  Carbohydrates: '<i class="fa-solid fa-wheat-awn"></i>',
  Fat: '<i class="fa-solid fa-droplet"></i>',
  Fiber: '<i class="fa-solid fa-seedling"></i>',
  Sodium: '<i class="fa-solid fa-cube"></i>',
};



let nutrition_colors = {
  Calories: "bg-orange",
  Protein: "bg-blue",
  Carbohydrates: "bg-yellow",
  Fat: "bg-red",
  Fiber: "bg-green",
  Sodium: "bg-pink",
};

// var random_number=Math.floor(Math.random()*meals.length)
var meal_img = document.getElementById("meal-img");
// console.log(random_number)
var tap_pane_ingredient = document.getElementById("pills-ingredients");
var tap_pane_instruction = document.getElementById("pills-instruction");
var tap_pane_nutrition = document.getElementById("pills-nutrition");
var tap_pane_Chefs_Tips = document.getElementById("pills-Chefs-Tips");
var prepare = document.getElementById("preparing");
var meal_type = document.getElementById("meal-type");
var meal_name = document.getElementById("meal-name");
var meal_description = document.getElementById("meal-description");
var custom_alert = document.querySelector(".custom-alert");
var recipe_require = document.getElementById("recipe_require");

var random_number = Math.floor(Math.random() * meals.length);

function get_random() {
  do {
    var new_random_num = Math.floor(Math.random() * meals.length);
  } while (random_number === new_random_num);
  var meal = meals[new_random_num];
  console.log(meal);
  
  ///////////////////display random meal image//////////////

  meal_img.innerHTML = `<img src="${meal.image}" alt="">
                <div id="reviews" class="reviews">
                    <i class="fas fa-star star"></i>
                    <span class="rating">${meal.rating}</span>
                    <span class="reviews-numbers">(${meal.reviews})</span>
                </div>
                <div id="prep-cook-servings" class="prep-cook-servings">
                    <div class="prep-time">
                        <i class="fas fa-clock"></i>
                        <span class="prep">Prep Time</span>
                        <span>${meal.prep_time}</span>
                    </div>
                    <div class="cook-time">
                        <i class="fa-solid fa-fire-burner"></i>
                        <span class="cook">Cook Time</span>
                        <span>${meal.cook_time}</span>
                    </div>
                    <div class="servings">
                        <i class="fas fa-users"></i>
                        <span class="serve">Servings</span>
                        <span>${meal.servings}</span>
                    </div>
                </div>
    `;
  prepare.innerHTML = `${meal.preparing}`;
  meal_type.innerHTML = `${meal.meal_type}`;

  meal_name.innerHTML = `${meal.meal_name}`;
  meal_description.innerHTML = `${meal.meal_description}`;
  /////display extended preparation time//////////
  if (meal.extended_Prep_Time) {
    console.log(meal.extended_Prep_Time);
    custom_alert.style.display = "flex";
    console.log(custom_alert);
    recipe_require.innerHTML = meal.extended_Prep_Time;
    console.log(recipe_require);
  } else {
    custom_alert.style.display = "none";
  }
  ///////////////////////////////////////////////
  // console.log(Object.keys(meal.ingredients).length);

  //////////////////display ingredients///////////////////////

  var ingredients_length = Object.keys(meal.ingredients).length;
  if (tap_pane_ingredient.innerHTML != "") {
    tap_pane_ingredient.innerHTML = "";
    var ingredient_num = 1;
    for (var key in meal.ingredients) {
      tap_pane_ingredient.innerHTML += `
    <div class="d-flex">
        <span class="rounded-4 ingredient-num">${ingredient_num}</span>
        <p class="color-gray">${meal.ingredients[key]}</p>
    </div>
    `;

      ingredient_num++;
    }
  } else {
    var ingredient_num = 1;
    for (var key in meal.ingredients) {
      tap_pane_ingredient.innerHTML += `
    <div class="d-flex">
        <span class="rounded-4 ingredient-num">${ingredient_num}</span>
        <p class="color-gray">${meal.ingredients[key]}</p>
    </div>
    `;

      ingredient_num++;
    }
  }

  //__________display instructions______//
  if (tap_pane_instruction.innerHTML != "") {
    var instruction_num = 1;
    tap_pane_instruction.innerHTML = "";
    for (var key in meal.instructions) {
      tap_pane_instruction.innerHTML += `
    <div class="d-flex instruction-data">
        <span class="instruction-num">${instruction_num}</span>
        <p>${meal.instructions[key]}</p>
    </div>
        
    `;

      instruction_num++;
    }
  } else {
    var instruction_num = 1;
    for (var key in meal.instructions) {
      tap_pane_instruction.innerHTML += `
    <div class="d-flex instruction-data">
        <span class="instruction-num">${instruction_num}</span>
        <p>${meal.instructions[key]}</p>
    </div>
        
    `;

      instruction_num++;
    }
  }

  //////display nutrition ///////
  var nutrition_content = document.querySelector(".nutrition-content");
  nutrition_content.innerHTML = "";
  var nutrition_num = 1;
  for (var key in meal.Nutrition) {
    nutrition_content.innerHTML += `
    <div class="d-flex nutrition">
        <span class="nutrition-icon ${nutrition_colors[key]}">${icons[key]}</span>
        <span>${key}</span>
        <p>${meal.Nutrition[key]}</p>
    </div>
        
    `;

    nutrition_num++;
  }
  //____ display chefTip’s ____________//
  tap_pane_Chefs_Tips.innerHTML = "";
  var tip_num = 1;
  for (var key in meal.cheifs_tips) {
    tap_pane_Chefs_Tips.innerHTML += `
    <div class="d-flex chef-tip">
        <p>${meal.cheifs_tips[key]}</p> 
    </div>    
    `;

    tip_num++;
  }


  random_number = new_random_num;
}
get_random();

