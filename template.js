
function templateSectionMenu(indexCategory){
    return /*html*/`
        <section id="${"foodCategory" + indexCategory}">
            <header>
                <img ${foodCategorys[indexCategory].img}>
                <h1>${foodCategorys[indexCategory].category}</h1>
            </header>
            <section id="${"mealsFoodCategory" + indexCategory}"></section>
        </section>
    `
}

function templateMeal(indexCategory, indexMeal){
    return /*html*/`
    <section id="${"category" + [indexCategory] + "Meal" + [indexMeal]}" class="singleMeal">
        <img ${allMeals[indexCategory][indexMeal].img}>
        <div>
            <div>
                <h2>${allMeals[indexCategory][indexMeal].header}</h2>
                <h2>${allMeals[indexCategory][indexMeal].price} €</h2>
                <p>${allMeals[indexCategory][indexMeal].ingredients}</p>
                <button>${allMeals[indexCategory][indexMeal].iconAddToBasket}</button>
            </div>
        </div>
    </section>
    `
}