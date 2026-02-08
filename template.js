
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

// .basketFrameStyleMobile {
//         @media only screen and (max-width: 690px) and (min-width: 320px) {
//             display: block;
//             height: 100%;
//             width: 100%;
//             z-index: 1;
//         }

//         .basketStyleMobile {
//             @media only screen and (max-width: 690px) and (min-width: 320px) {
//                 width: 100%;
//                 height: 100dvh;
//                 position: fixed;
//                 bottom: 0;
//                 z-index: 1000;
//                 padding: 48px 24px;
//                 background-color: #363534;
//                 color: #fdeadc;
//                 text-align: center;

//                 h1 {
//                     font-size: 36px;
//                     margin-bottom: 36px;
//                 }

//                 #imgBasket {
//                     margin-top: 56px;
//                 }

//                 /* basket meals */

//                 #basketContent {
//                     width: 100%;
//                     height: 400px;
//                     overflow: auto;
//                     scrollbar-color: #fdeadc #363534;
//                     scrollbar-width: thin;
//                 }

//                 .oneMealBasket {
//                     background-color: #fdeadc;
//                     color: #363534;
//                     padding: 16px;
//                     border-radius: 10px;
//                     font-size: 22px;
//                     font-weight: 700;
//                     margin-bottom: 16px;

//                     #headerMealBasket {
//                         display: flex;
//                         justify-content: space-between;
//                     }

//                     #bottomMealBasket {
//                         display: flex;
//                         justify-content: space-between;

//                         #basketCounterMeal {
//                             display: flex;
//                             justify-content: space-between;
//                             width: 50px;
//                         }
//                     }
//                 }

//                 /* basket price */

//                 #basketPrice {
//                     position: absolute;
//                     bottom: 0;
//                     left: 0;
//                     padding: 40px 24px;
//                     width: 100%;

//                     #basketPriceSection {
//                         width: 100%;
//                         color: white;
//                         font-size: 20px;
//                         font-weight: 600;

//                         #priceSubtotal {
//                             #subtotalWrapper1 {
//                                 display: flex;
//                                 justify-content: space-between;
//                             }

//                             #subtotalWrapper2 {
//                                 display: flex;
//                                 justify-content: space-between;
//                             }
//                         }

//                         #saparator {
//                             border-top: 2px solid white;
//                         }

//                         #priceTotal {
//                             display: flex;
//                             justify-content: space-between;
//                         }

//                         #buttonBuyNow {
//                             background-color: #e76c1f;
//                             border-radius: 60px;
//                             width: 320px;
//                             height: 64px;
//                             font-size: 32px;
//                             font-weight: 700;
//                             margin-top: 24px;
//                         }
//                     }
//                 }
//             }
//         }
//     }