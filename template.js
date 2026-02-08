
// #region template functions main page

// template für eine menü-section
function templateSectionMenu(indexCategory){
    return /*html*/`
        <section id="${"foodCategory" + indexCategory}" class="foodCategories">
            <header>
                <div class="headerContentWrapper">
                    <img ${foodCategorys[indexCategory].img}>
                    <h1>${foodCategorys[indexCategory].category}</h1>
                </div>
            </header>
            <section id="${"mealsFoodCategory" + indexCategory}" class="foodCategoryMealSection"></section>
        </section>
    `
};

// template für ein Gericht, das in die entsprechende menü-sectiongerendert wird
function templateMeal(indexCategory, indexMeal){
    return /*html*/`
    <section id="${"category" + [indexCategory] + "Meal" + [indexMeal]}" class="singleMeal">
        <img class="imgMeal" ${allMeals[indexCategory][indexMeal].img}>
        <div class="singleMealContentWrapper">
            <div class="headerSingleMeal">
                <h2>${allMeals[indexCategory][indexMeal].header}</h2>
                <h2 class="mealHeaderPrice">${changeNumberFormat(allMeals[indexCategory][indexMeal].price)}</h2>
            </div>
            <p>${allMeals[indexCategory][indexMeal].ingredients}</p>
            <div class="buttonWrapper">
                <button onclick="addToBasket(${indexCategory} , ${indexMeal})">Add to basket</button>
            </div>
        </div>
    </section>
    `
};

{/* <button onclick="addToBasket(${indexCategory} , ${indexMeal})">${allMeals[indexCategory][indexMeal].iconAddToBasket}</button> */}

// #endregion


// #region template functions basket

// template für Grungstruktur des Warenkorbs
function templateBasket(){
    return /*html*/`
        <div id="basket" class="basketStyle">
            <div id="buttonCloseContainer"></div>
            <h1>Your Basket</h1>
            <section id="basketContent"></section>
            <section id="basketPrice"></section>
        </div>
    `
};

// template für Inhalt der angezeigt wird, wenn Warenkorb leer ist
function templateEmptyBasket(){
    return /*html*/`
        <section id="emptyBasketContent">
            <p>
                Nothing here yet. Go ahead and choose something
                delicios!
            </p>
            <img id="imgBasket"
                src="./assets/icons/empty-basket.png"
                alt="basket image"
            />
        </section>
    `
};

// template für ein Gericht, das in den Warenkorb gerendert wird
function templateBasketEntry(indexCategory, indexMeal){
    return /*html*/`
        <section id="${"basketMeal" + indexMeal + indexCategory}" class="oneMealBasket">
            <div id="headerMealBasket">
                <h2>${allMeals[indexCategory][indexMeal].header}</h2>
                <button onclick="deleteFromBasket(${indexCategory}, ${indexMeal})"><img src="./assets/icons/trash-default.png" alt="icon trash"></button>
            </div>
            <div id="bottomMealBasket">
                <div id="basketCounterMeal">
                    <button onclick="inBasketCounterDown(${indexCategory} , ${indexMeal})">-</button>
                    <p id="${"inBasketCounter" + indexCategory + indexMeal}">${allMeals[indexCategory][indexMeal].inBasketCounter}</p>
                    <button onclick="inBasketCounterUp(${indexCategory} , ${indexMeal})">+</button>
                </div>
                <div>
                    <p id="${"price" + indexCategory + indexMeal}">${changeNumberFormat(allMeals[indexCategory][indexMeal].price)}</p>
                </div>
            </div>
        </section>
        
    `
};

// template für preis-section im Warenkorb
function templateCalculatePrice(){
    return /*html*/`
        <section id="basketPriceSection">
            <section id="priceSubtotal">
                <div id="subtotalWrapper1">
                    <p>Subtotal</p>
                    <p>${changeNumberFormat(totalPrice)}</p>
                </div>
                <div id="subtotalWrapper2">
                    <p>Delivery fee</p>
                    <p>4,99 €</p>
                </div>
            </section>
            <div id="saparator"></div>
            <section id="priceTotal">
                <div>Total</div>
                <div>${changeNumberFormat(totalPrice + 4.99)}</div>
            </section>
            <button id="buttonBuyNow" onclick="openDialog()">Buy now (${changeNumberFormat(totalPrice + 4.99)})</button>
        </section>
    `
};

function templateCloseButtonBasket(){
    return /*html*/`
        <button id="closeButtonBasket" onclick="closeBasket()">
            <img src="./assets/icons/close.png" alt="close button">
        </button>
    `
}

// #endregion

