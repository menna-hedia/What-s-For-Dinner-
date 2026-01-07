var recipes = [
    {
        name: "Shrimp Scampi",
        description: "Garlicky shrimp in white wine butter sauce",
        alt: "Shrimp Scampi",
        image: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?q=80&w=800&auto=format&fit=crop",
        prepTime: 10 ,
        cookTime: 15 ,
        servings: 2 ,
        difficulty: "Easy",
        category: "Seafood",
        ratings: 4.8,
        reviews: 356 ,
        ingredients: [
            "400g large shrimp, peeled",
            "300g linguine pasta",
            "6 cloves garlic, minced",
            "1/2 cup white wine",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "Fresh parsley, chopped",
            "Lemon juice and zest",
            "Red pepper flakes",
        ],
        instructions: [
            "Cook linguine according to package directions. Reserve 1 cup pasta water.",
            "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            "Garnish with parsley, lemon zest, and serve immediately.",
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "36g",
            carbs: "54g",
            fat: "18g",
            fiber: "3g",
            sodium: "620mg",
        },
        tips: [
            "Don't overcook shrimp - they cook very quickly",
            "Use good quality white wine for best flavor",
            "Toss pasta in sauce for maximum flavor absorption",
            "Add extra lemon for bright, fresh taste",
        ],
    },
    {
        name: "Thai Green Curry",
        description: "Thai Green Curry",
        alt:
            "thai green curry with vegetables, vibrant and aromatic, asian cuisine, food photography",
        image:
            "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop",
        prepTime: 15,
        cookTime: 25,
        servings: 4 ,
        difficulty: "Intermediate",
        category: "Asian",
        ratings: 4.7,
        reviews: 312 ,
        ingredients: [
            "2 tablespoons green curry paste",
            "400ml coconut milk",
            "300g chicken breast, sliced",
            "1 red bell pepper, sliced",
            "100g green beans",
            "1 eggplant, cubed",
            "2 tablespoons fish sauce",
            "1 tablespoon palm sugar",
            "Fresh Thai basil leaves",
        ],
        instructions: [
            "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
            "Add half the coconut milk and stir to combine with the curry paste.",
            "Add sliced chicken and cook until no longer pink, about 5 minutes.",
            "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
            "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
            "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "26g",
            carbs: "22g",
            fat: "26g",
            fiber: "5g",
            sodium: "890mg",
        },
        tips: [
            "Adjust spice level by using more or less curry paste",
            "Add vegetables in stages based on cooking time needed",
            "Fresh Thai basil is essential for authentic flavor",
            "Use full-fat coconut milk for richest, creamiest sauce",
        ],
    },
    {
        name: "Chicken Tikka Masala",
        description: "Rich and creamy Indian curry with tender chicken pieces",
        alt: "Chicken Tikka Masala",
        image:
            "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
        prepTime: 20,
        cookTime: 30,
        servings: 4,
        difficulty: "Intermediate",
        category: "Asian",
        ratings: 4.7,
        reviews: 389,
        ingredients: [
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes",
            "Fresh cilantro for garnish",
        ],
        instructions: [
            "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
            "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
            "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
            "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
            "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
            "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
        ],
        nutrition: {
            calories: "450 kcal",
            protein: "38g",
            carbs: "24g",
            fat: "22g",
            fiber: "4g",
            sodium: "760mg",
        },
        tips: [
            "Marinate chicken overnight for deeper flavor",
            "Use full-fat coconut cream for richest sauce",
            "Adjust spice level by varying the tikka paste amount",
            "Serve with naan bread and basmati rice",
        ],
    },
    {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        alt: "Margherita Pizza",
        image:
            "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
        prepTime: 90,
        cookTime: 12,
        servings: 2 ,
        difficulty: "Intermediate",
        category: "Italian",
        ratings: 4.9,
        reviews: 512,
        ingredients: [
            "300g pizza dough",
            "200g crushed tomatoes",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "2 cloves garlic, minced",
            "Salt and pepper to taste",
            "Parmesan cheese for topping",
        ],
        instructions: [
            "Let pizza dough come to room temperature and rest for 1 hour.",
            "Preheat oven to maximum temperature (usually 250°C/480°F).",
            "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
            "Roll out dough on a floured surface to desired thickness.",
            "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
            "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
        ],
        nutrition: {
            calories: "580 kcal",
            protein: "24g",
            carbs: "68g",
            fat: "22g",
            fiber: "4g",
            sodium: "920mg",
        },
        tips: [
            "Use a pizza stone for crispier crust",
            "Don't overload with toppings - less is more",
            "Add basil after baking to keep it fresh",
            "Let dough rest properly for best texture",
        ],
    },
    {
        name: "Caesar Salad",
        description: "Classic salad with crispy romaine and creamy dressing",
        alt:
            "Caesar Salad",
        image:
            "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800&auto=format&fit=crop",
        prepTime: 15,
        cookTime:0,
        servings: 2 ,
        difficulty: "Easy",
        category: "Mediterranean",
        ratings: 4.4,
        reviews: 198 ,
        ingredients: [
            "1 large romaine lettuce",
            "1/2 cup Caesar dressing",
            "1/2 cup parmesan cheese, shaved",
            "1 cup croutons",
            "2 anchovy fillets (optional)",
            "Lemon wedges",
            "Black pepper",
        ],
        instructions: [
            "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
            "Place lettuce in a large salad bowl.",
            "Add Caesar dressing and toss until evenly coated.",
            "Add croutons and half the parmesan cheese. Toss gently.",
            "Top with remaining parmesan shavings and anchovies if using.",
            "Serve immediately with lemon wedges and fresh black pepper.",
        ],
        nutrition: {
            calories: "320 kcal",
            protein: "12g",
            carbs: "18g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg",
        },
        tips: [
            "Use cold, crisp lettuce for best texture",
            "Make homemade croutons for better flavor",
            "Add grilled chicken for a complete meal",
            "Don't dress salad until ready to serve",
        ],
    },
]

var oldValue;
function displayRandom() {

    // random 
    var random = Math.floor(Math.random() * recipes.length);
    while (random == oldValue) {
        random = Math.floor(Math.random() * recipes.length);
    }
    oldValue = random;

    //change image
    document.getElementById("image").src= recipes[random].image;
    document.getElementById("image").alt= recipes[random].alt;

    // change rating badge
    document.getElementById("ratings").innerHTML = `<span class="fw-bold text-dark" id="ratings">${recipes[random].ratings}</span>`;
    document.getElementById("reviews").innerHTML = `<span class="text-muted ms-1" id="reviews">(${recipes[random].reviews} reviews)</span>`;

    // change stats
    document.getElementById("prepTime").innerHTML = `<p class="stat-value fw-bold" id="prepTime">${recipes[random].prepTime} min</p>`;
    document.getElementById("cookTime").innerHTML = `<p class="stat-value fw-bold" id="cookTime">${recipes[random].cookTime} min</p>`;
    document.getElementById("servings").innerHTML = `<p class="stat-value fw-bold " id="servings">${recipes[random].servings} people</p>`;

    // change header 
    document.getElementById("difficulty").innerHTML = `<span id="difficulty" class=" rounded-4 fw-semibold small px-3 py-1 badge-easy me-2">${recipes[random].difficulty}</span>`;
    document.getElementById("category").innerHTML = `<span id="category" class=" rounded-4 fw-semibold small px-3 py-1 badge-category">${recipes[random].category}</span>`;
    document.getElementById("name").innerHTML = `<h1 class="h2 fw-bold text-dark mb-2" id="name">${recipes[random].name}</h1>`;
    document.getElementById("description").innerHTML = `<p class="text-muted" id="description">${recipes[random].description}</p>`;

    //warning
    var totalTime = recipes[random].cookTime + recipes [random].prepTime;
    var warning = document.getElementById("warning-alert");
    if (totalTime < 45) {
        warning.classList.add("d-none");
    } else {
        warning.classList.remove("d-none");
    }

    //change ingredients
    ingredients = "";
    for (var i = 0; i < recipes[random].ingredients.length; i++) {
        ingredients += `<li class="d-flex mb-3 align-items-start">
                            <div class="ingredient-number bg-orange d-flex align-items-center justify-content-center text-white fs-6 fw-bold me-3 flex-shrink-0  rounded-circle">${i+1}</div>
                            <span>${recipes[random].ingredients[i]}</span>
                        </li>`
    }
    document.getElementById("ingredients-list").innerHTML=ingredients;

    //change instructions
    instructions = "";
    for (var i = 0; i < recipes[random].instructions.length; i++) {
        instructions +=`<div class="d-flex align-items-center mb-4">
                            <div class="step-number bg-orange rounded-4 d-flex align-items-center justify-content-center text-white fs-5 fw-bold me-3 flex-shrink-0">${i+1}</div>
                                <div>
                                    <p class="mb-0 text-muted">${recipes[random].instructions[i]}</p>
                                 </div>
                        </div>`
    }
    document.getElementById("instructions-list").innerHTML=instructions;

    //change nutrition
    document.getElementById("calories").innerHTML=`<span class="fw-bold text-black fs-5" id="calories">${recipes[random].nutrition.calories}</span>`;
    document.getElementById("protein").innerHTML=`<span class="fw-bold text-black fs-5" id="protein">${recipes[random].nutrition.protein}</span>`;
    document.getElementById("carbs").innerHTML=`<span class="fw-bold text-black fs-5" id="carbs">${recipes[random].nutrition.carbs}</span>`;
    document.getElementById("fat").innerHTML=`<span class="fw-bold text-black fs-5" id="fat">${recipes[random].nutrition.fat}</span>`;
    document.getElementById("fiber").innerHTML=`<span class="fw-bold text-black fs-5" id="fiber">${recipes[random].nutrition.fiber}</span>`;
    document.getElementById("sodium").innerHTML=`<span class="fw-bold text-black fs-5" id="sodium">${recipes[random].nutrition.sodium}</span>`;

    //change Chef's Tips
    tips = "";
    for (var i = 0; i < recipes[random].tips.length; i++) {
        tips +=`<div class="tip-item d-flex align-items-start rounded-3 p-3 mb-3">
                            <i class="fas fa-circle-check text-orange me-3 fs-5"></i>
                            <p class="mb-0">${recipes[random].tips[i]}</p>
                        </div>`
    }
    document.getElementById("tips-list").innerHTML=tips;

}