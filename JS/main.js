var meals = [
    {
        id: 1,
        name: "Teriyaki Chicken Bowl",
        description: "Sweet and savory chicken over rice with vegetables.",
        image: "./images/photo-1546069901-eacef0df6022.avif",
        rating: 4.7,
        reviewsCount: 367,
        prepTime: "15 mins",
        cookTime: "20 mins",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Asian",
        ingredients: [
            "400g chicken thighs, sliced",
            "1/2 cup teriyaki sauce",
            "2 cups cooked rice",
            "1 carrot, julienned",
            "Sesame seeds",
            "Green onions, sliced",
            "1 tablespoon sesame oil"
        ],
        instructions: [
            "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
            "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
            "Meanwhile, steam broccoli and carrots until tender-crisp.",
            "Divide rice between bowls.",
            "Top with teriyaki chicken and steamed vegetables.",
            "Garnish with sesame seeds and green onions. Serve hot."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "42g",
            carbs: "58g",
            fat: "14g",
            fiber: "4g",
            sodium: "1240mg"
        },
        chefTips: [
            "Use chicken thighs for juicier meat",
            "Make homemade teriyaki sauce for better flavor control",
            "Add edamame for extra protein",
            "Meal prep by cooking rice and chicken ahead"
        ]
    },
    {
        id: 2,
        name: "Caprese Sandwich",
        description: "Fresh Italian sandwich with mozzarella, tomato, and basil.",
        image: "./images/photo-1509722747041-616f39b57569.avif",
        rating: 4.5,
        reviewsCount: 189,
        prepTime: "10 mins",
        cookTime: "5 mins",
        servings: 2,
        difficulty: "Easy",
        cuisine: "Italian",
        ingredients: [
            "1 ciabatta bread",
            "200g fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "3 tablespoons pesto",
            "2 tablespoons balsamic glaze"
        ],
        instructions: [
            "Slice ciabatta bread horizontally.",
            "Toast bread lightly until just crispy.",
            "Spread pesto on both sides of bread.",
            "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
            "Drizzle with olive oil and balsamic glaze.",
            "Close sandwich, cut in half, and serve immediately."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "22g",
            carbs: "48g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg"
        },
        chefTips: [
            "Use ripe, in-season tomatoes for best flavor",
            "Buffalo mozzarella is traditional but harder to slice",
            "Toast bread lightly - not too crispy"
        ]
    },
   {
    id: 3,
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "./images/photo-1546069901-ba9599a7e63c.avif",
    rating: 4.5,
    reviewsCount: 156,
    prepTime: "20 min",
    cookTime: "35 min",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    ingredients: [
        "1 cup quinoa",
        "Cherry tomatoes, halved",
        "Cucumber, diced",
        "Red onion, sliced",
        "Kalamata olives",
        "Feta cheese, crumbled",
        "Fresh parsley",
        "Tahini dressing"
    ],
    instructions: [
        "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
        "While quinoa cooks, prepare all vegetables and set aside.",
        "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
        "Fluff cooked quinoa with a fork and let cool slightly.",
        "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives."
    ],
    nutrition: {
        calories: "480 kcal",
        protein: "18g",
        carbs: "58g",
        fat: "20g",
        fiber: "10g",
        sodium: "540mg"
    },
    chefTips: [
        "Rinse quinoa well to remove bitter coating",
        "Let quinoa cool before adding fresh ingredients",
        "Make extra tahini dressing - it keeps well in the fridge",
        "Add grilled chicken or chickpeas for extra protein"
    ]
  }
];

var currentIndex = -1;

function getRandomMeal() {
    var randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * meals.length);
    } while (randomIndex === currentIndex && meals.length > 1);

    currentIndex = randomIndex;
    displayMeal(meals[randomIndex]);
}

function displayMeal(meal) {
    document.getElementById("mealImage").src = meal.image;
    document.getElementById("mealImage").alt = meal.name;
    document.getElementById("mealRating").textContent = meal.rating;
    document.getElementById("mealReviews").textContent = "(" + meal.reviewsCount + " reviews)";
    document.getElementById("prepTime").textContent = meal.prepTime;
    document.getElementById("cookTime").textContent = meal.cookTime;
    document.getElementById("servings").textContent = meal.servings + " people";
    document.getElementById("difficultyTag").textContent = meal.difficulty;
    document.getElementById("cuisineTag").textContent = meal.cuisine;
    document.getElementById("mealName").textContent = meal.name;
    document.getElementById("mealDesc").textContent = meal.description;

    var ingredients = "";
    for (var i = 0; i < meal.ingredients.length; i++) {
        ingredients +=
            '<li class="d-flex align-items-center gap-3 mb-2">' +
                '<span class="ing-num rounded-circle d-inline-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0">' + (i + 1) + '</span>' +
                '<span class="text-dark">' + meal.ingredients[i] + '</span>' +
            '</li>';
    }
    document.getElementById("ingredientsList").innerHTML = ingredients;

    var instructions = "";
    for (var j = 0; j < meal.instructions.length; j++) {
        instructions +=
            '<li class="d-flex align-items-center gap-3 mb-3">' +
                '<span class="step-box rounded-3 d-inline-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0">' + (j + 1) + '</span>' +
                '<span class="text-secondary">' + meal.instructions[j] + '</span>' +
            '</li>';
    }
    document.getElementById("instructionsList").innerHTML = instructions;

    var nutritionItems = [
        { label: "Calories", value: meal.nutrition.calories, icon: "fa-fire", bg: "#fff1e6", color: "#f95716" },
        { label: "Protein", value: meal.nutrition.protein, icon: "fa-dumbbell", bg: "#e8f1ff", color: "#2563eb" },
        { label: "Carbohydrates", value: meal.nutrition.carbs, icon: "fa-leaf", bg: "#fef9c3", color: "#ca8a04" },
        { label: "Fat", value: meal.nutrition.fat, icon: "fa-tint", bg: "#fee2e2", color: "#dc2626" },
        { label: "Fiber", value: meal.nutrition.fiber, icon: "fa-seedling", bg: "#dcfce7", color: "#16a34a" },
        { label: "Sodium", value: meal.nutrition.sodium, icon: "fa-cube", bg: "#fce7f3", color: "#db2777" }
    ];

    var nutrition = "";
    for (var k = 0; k < nutritionItems.length; k++) {
        var item = nutritionItems[k];
        nutrition +=
            '<div class="col-md-6">' +
                '<div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-light">' +
                    '<div class="d-flex align-items-center gap-3">' +
                        '<span class="nut-icon rounded-3 d-inline-flex align-items-center justify-content-center flex-shrink-0" style="background-color:' + item.bg + '; color:' + item.color + ';">' +
                            '<i class="fas ' + item.icon + '"></i>' +
                        '</span>' +
                        '<span class="text-secondary fw-medium">' + item.label + '</span>' +
                    '</div>' +
                    '<strong class="fs-5 text-dark">' + item.value + '</strong>' +
                '</div>' +
            '</div>';
    }
    document.getElementById("nutritionGrid").innerHTML = nutrition;

    var tips = "";
    for (var t = 0; t < meal.chefTips.length; t++) {
        tips +=
            '<li class="tip-card d-flex align-items-center gap-3 p-3 rounded-3 mb-2">' +
                '<span class="tip-check rounded-circle d-inline-flex align-items-center justify-content-center text-white flex-shrink-0">' +
                    '<i class="fas fa-check small"></i>' +
                '</span>' +
                '<span class="text-dark">' + meal.chefTips[t] + '</span>' +
            '</li>';
    }
    document.getElementById("tipsList").innerHTML = tips;
}
getRandomMeal();