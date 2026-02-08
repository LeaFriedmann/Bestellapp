// #region class

class Meal {
    // #region properties

    img = "defaultImg";
    header = "defaultHeader";
    price = 0;
    priceCalculated = 0;
    ingredients = "defaultIngredients";
    inBasket = false;
    inBasketCounter = 0;

    // #endregion

    constructor(newImg, newHeader, newPrice, newIngredients) {
        this.img = newImg;
        this.header = newHeader;
        this.price = newPrice;
        this.ingredients = newIngredients;
    }
};

class FoodCategory{
    img = "defaultImg";
    category = "defaultCategory";

    constructor(newImg, newCategory){
        this.img = newImg;
        this.category = newCategory;
    }
};

// #endregion


// #region variables

// #region variables // food arrays

const menuBurger = [
    new Meal(
        "src='./assets/img/burger-veggie.png' alt='Veggie-Burger'",
        "Veggie-Burger",
        16.9,
        "Mixed green Salad, Tomatoes, Edamame, Mushrooms"
    ),
    new Meal(
        "src='./assets/img/burger-all-meat.png' alt='Burger all meat'",
        "All-Meat-Burger",
        15.9,
        "Beef, Bacon, Dill Pickles, Smoked cheese, Ketchup, BBQ sauce"
    ),
    new Meal(
        "src='./assets/img/burger-beef.png' alt='Bureger Beef'",
        "Beef-Burger",
        14.9,
        "Beef, Cheese, Tomatoes, Lettuce, Onion",
    ),
    new Meal(
        "src='./assets/img/burger-chicken.png' alt='Burger Chicken'",
        "Chicken-Burger",
        15.9,
        "Chicken, Cheese, Tomatoes, Lettuce, Onion, Bell peppper"
    )
];

const menuPizza = [
    new Meal(
        "src='./assets/img/pizza-chorizo.png' alt='Pizza Chorizo'",
        "Pizza Chorizo",
        13.9,
        "Tomatoe slices, Mozzarella, Chorizo",
    ),
    new Meal(
        "src='./assets/img/pizza-fromaggi.png' alt='Pizza Quattro Fromaggi'",
        "Pizza Quaddro Fromaggi",
        14.9,
        "Mozzarela, Gorgonzola, Fontina, Parmigiano Reggiano"
    ),
    new Meal(
        "src='./assets/img/pizza-funghi.png' alt='Pizza Funghi'",
        "Pizza Funghi",
        12.9,
        "Red onion, Olives, Mushrooms, Mozzarella"
    ),
    new Meal(
        "src='./assets/img/pizza-margherita.png' alt='Pizza Margherita'",
        "Pizza Margherita",
        12.9,
        "Tomato sauce, Mozzarella"
    )
];

const menuSalad = [
    new Meal(
        "src='./assets/img/salad-beef-arugula.png' alt='Salad-Beef-Arugula'",
        "Salad Beef-Arugula",
        16.9,
        "Beef, Arugula, Field salad"
    ),
    new Meal(
        "src='./assets/img/salad-mini-green.png' alt='Salad-mini-green'",
        "Mini green Salad",
        7.9,
        "Green Salad, Cucumber, carrots"
    ),
    new Meal(
        "src='./assets/img/salad-sea-food.png' alt='Salad-Sea-Food'",
        "Salad Sea-Food",
        16.9,
        "Mixed greens, Tomatoes, Mussels, Shrimp"
    ),
    new Meal(
        "src='./assets/img/salat-vegan.png' alt='Salad-Vegan'",
        "Salad-Vegan",
        14.9,
        "Green Salad, Tomatoes, Cucumber, Edamame, Tofu, Peanuts"
        )
];

let allMeals = [menuBurger, menuPizza, menuSalad];

const allMealsDefault = JSON.stringify(allMeals);

const foodCategorys = [
    new FoodCategory("src='./assets/icons/burger-icon.png' alt='Burger-icon'", "Burger"),
    new FoodCategory("src='./assets/icons/pizza-icon.png' alt='Pizza-icon'", "Pizza"),
    new FoodCategory("src='./assets/icons/salad-icon.png' alt='Salad-icon'", "Salad")
];

// #endregion

let totalPrice = 0;

let totalMealsInBasket = 0;

let basketIsShown;

// #endregion


// #region functions // render

function renderMenu(){

    // sektion in der alle Kategoriel + Gerichte sind
    const sectionMenu = document.getElementById("sectionMenu");
    sectionMenu.innerHTML = "";

    // rendert eine Kategorie (header mit icon und Überschrift), bis foodCategorys vorbei ist
    for (let indexCategory = 0; indexCategory < foodCategorys.length; indexCategory++) {
        sectionMenu.innerHTML += templateSectionMenu(indexCategory);

        // sektion die in im vorherigen Schritt gerendert wurde, in die alle Gerichte der Kategorie im nächten Schritt
        //  gerendert werden
        const menuSectionPart = document.getElementById("mealsFoodCategory" + indexCategory);
        menuSectionPart.innerHTML = "";

        // rendert alle Gerichte in einer Kategorie (indexCategory), indexMeal ist index des Gerichts
        for (let indexMeal = 0; indexMeal < allMeals[indexCategory].length; indexMeal++) {
            menuSectionPart.innerHTML += templateMeal(indexCategory, indexMeal);
            
        };
    };

    renderSectionBasket();
    renderEmptyBasket();
};


// #region functions // render // basket

// rendert section, in die der Warenkorb kommt
// + setzt basketIsShown auf true
function renderSectionBasket(){

    const sectionBasket = document.getElementById("basketFrame");
    sectionBasket.innerHTML = templateBasket();

    basketIsShown = true;
};

//rendert was angezeigt wird, wenn Warenkorb leer ist
function renderEmptyBasket(){

    const emptyBasket = document.getElementById("basketContent");
    emptyBasket.innerHTML = templateEmptyBasket();
};

// rendert kompletten Warenkorb
function renderBasket(indexCategory, indexMeal){

    if (!basketIsShown) {
        renderSectionBasket();
        renderEmptyBasket();
    };
    renderBasketMealSection(indexCategory, indexMeal);
    renderBasketPriceSection();
    renderBasketCounter(indexCategory, indexMeal);
    changePrice(indexCategory, indexMeal);
};

// rendert ein Gericht, das zum warenkorb hinzugefügt wird, falls es noch nicht drin ist
// + entfernt Inhalt des leeren Warenkorbs
// + erhöht totalMealsInBasket um 1
function renderBasketMealSection(indexCategory, indexMeal){

    const emptyBasket = document.getElementById("emptyBasketContent");
    
    if (totalMealsInBasket < 1) {
        emptyBasket.remove();
    };
        
        const basketSections = document.getElementById("basketContent");

        if (!allMeals[indexCategory][indexMeal].inBasket) {
        
            basketSections.innerHTML += templateBasketEntry(indexCategory, indexMeal);
            allMeals[indexCategory][indexMeal].inBasket = true;
        };

            totalMealsInBasket += 1;
};

// rendert die Sektion im Warenkorb, die den Preis anzeigt
function renderBasketPriceSection(){

    const priceSection = document.getElementById("basketPrice");
    priceSection.innerHTML = "";

    priceSection.innerHTML = templateCalculatePrice();
};

// rendert die Anzeige wie oft ein Bestimmtes Gericht im Warenkorb ist
function renderBasketCounter(indexCategory, indexMeal){

    const newBasketCounter = document.getElementById("inBasketCounter" + indexCategory + indexMeal);
    newBasketCounter.innerHTML = "";

    newBasketCounter.innerHTML = allMeals[indexCategory][indexMeal].inBasketCounter;
};

//ändert den Preis eines einzelnen Gerichts im Warenkorb (wenn sich die Anzahl erhöht oder verringert)
function changePrice(indexCategory, indexMeal){

    const newPrice = document.getElementById("price" + indexCategory + indexMeal);
    newPrice.innerHTML = "";

    newPrice.innerHTML = changeNumberFormat(allMeals[indexCategory][indexMeal].priceCalculated);
};

// #endregion

// #endregion


// #region functions // basket

// ausgelöst wenn man auf button "add to basket" klickt
// verändert Werte des ensprechenden Gerichts: Anzahl des Gerichts im Warenkorb, kompletter Preis des Gerichts im Warenkorb
// + erhöht den Gesamtpreis um den einzelpreis des Gerichts
function addToBasket(indexCategory, indexMeal){  

    allMeals[indexCategory][indexMeal].inBasketCounter += 1;
    allMeals[indexCategory][indexMeal].priceCalculated += allMeals[indexCategory][indexMeal].price;

    totalPrice += allMeals[indexCategory][indexMeal].price;

    renderBasket(indexCategory, indexMeal);
};

// ausgelöst wenn man auf button + des Gerichts klickt
// berechnet den Gesamtpreis des gerichts im Warenkorb
// erhöht den Gesamtpreis um die Höhe des Gerichts
// erhöht die Gesamt-Anzahl der Gerichte im Warenkorb
// rendert veränderte Werte des Gerichts im Warenkorb  
function inBasketCounterUp(indexCategory, indexMeal){

    allMeals[indexCategory][indexMeal].inBasketCounter += 1;

    // multipliziert preis des gerichts mit anzahl des Gerichts im Warenkorb und ändert den Gesamtpreis des Gerichts
    allMeals[indexCategory][indexMeal].priceCalculated = allMeals[indexCategory][indexMeal].price * allMeals[indexCategory][indexMeal].inBasketCounter;

    totalPrice += allMeals[indexCategory][indexMeal].price;
    totalMealsInBasket += 1;

    renderBasketCounter(indexCategory, indexMeal);
    changePrice(indexCategory, indexMeal);
    renderBasketPriceSection();
};

// ausgelöst wenn man auf button - des Gerichts klickt
// das gleichte wie bei inBasketcounterUp, nur dass sich die werte verringern
// wenn man auf - drückt wenn das Gericht nur nocht 1x im Warenkorb ist, wird das Gericht aus dem Waraenkorb gelöscht
function inBasketCounterDown(indexCategory, indexMeal){

    if (allMeals[indexCategory][indexMeal].inBasketCounter > 1) {
        allMeals[indexCategory][indexMeal].inBasketCounter -= 1;

        allMeals[indexCategory][indexMeal].priceCalculated = allMeals[indexCategory][indexMeal].price * allMeals[indexCategory][indexMeal].inBasketCounter;

        totalPrice -= allMeals[indexCategory][indexMeal].price;
        totalMealsInBasket -= 1;

        renderBasketCounter(indexCategory, indexMeal);
        changePrice(indexCategory, indexMeal);
        renderBasketPriceSection();
    }

    else{
        deleteFromBasket(indexCategory, indexMeal)
    };
};

// ausgelöst wenn man auf - drückt und nur noch ein gericht im warenkorb ist, oder wenn man auf Mülleimer button klickt
// entfernt die section in der sich das entsprechende Gericht befindet
// zieht gesamtpreis des gerichts vom Gesamtpreis ab und renert Preis-section
// verringert Gesamtanzahl der Gerichte im Warenkorb um die Anzahl der entsprechenden Gerichts das entfernt wird
// setzt werte des objects zurück
// fügt Inhalt des leeren warenkorbs hinzu, falls die Gesamtamzahl der gerichte bei 0 ist
function deleteFromBasket(indexCategory, indexMeal){

    const mealToDelete = document.getElementById("basketMeal" + indexMeal + indexCategory);

    mealToDelete.remove();
    
    totalPrice = totalPrice - allMeals[indexCategory][indexMeal].priceCalculated;
    renderBasketPriceSection();

    totalMealsInBasket -= allMeals[indexCategory][indexMeal].inBasketCounter;

    allMeals[indexCategory][indexMeal].inBasket = false;
    allMeals[indexCategory][indexMeal].inBasketCounter = 0;
    allMeals[indexCategory][indexMeal].priceCalculated = 0;

    if (totalMealsInBasket < 1) {

        const basketpriceSection = document.getElementById("basketPriceSection");
        basketpriceSection.remove();

        renderEmptyBasket();
    };
};

// ausgelöst wenn sich Bestellbestätigung öffnet
// entfernt komplette Warenkorb-section
// weist allMeals die default werte zu
// setzt Gesamtpreis und Gesamtanzhl der gerichte im Warenkorb auf 0
// weist basketIsShown false zu
function deleteBasket(){

    const wholeBasket = document.getElementById("basket");
    wholeBasket.remove();
    
    const backFromJson = JSON.parse(allMealsDefault);
    allMeals = "";
    allMeals = backFromJson;

    totalPrice = 0;

    totalMealsInBasket = 0;

    basketIsShown = false;

    document.getElementById("menuBarMobile").classList.remove("hideMenuBar");
};

// fügt close button bei mobile version hinzu
function addCloseButton(){
    const closeButtonContainer = document.getElementById("buttonCloseContainer");
    closeButtonContainer.innerHTML = templateCloseButtonBasket();
};

// rendert warenkorb nach bestellung neu
// macht warenkorb sichtbar in mobile version und lässt menu bar verschwinden
function openBasket(){
    if (!basketIsShown) {
        renderSectionBasket();
        renderEmptyBasket();
    };

    document.getElementById("basketFrame").classList.remove("basketFrameHide");
    document.getElementById("menuBarMobile").classList.add("hideMenuBar");
    
    addCloseButton();
};

// lässt warenkorb verschwinden, macht menu bar wieder sichtbar
function closeBasket(){
    document.getElementById("basketFrame").classList.add("basketFrameHide");
    document.getElementById("menuBarMobile").classList.remove("hideMenuBar");
};

// ändert number format von . zu ,
function changeNumberFormat(number){
    return new Intl.NumberFormat("de-DE", {style: "currency", currency: "EUR"}).format(number);
};

// #endregion


// #region functions // dialog

const dialogConfirmation = document.getElementById("dialogOrderConfirmation");

// ausgelöst bei klick auf bestellen
// öffnet Bestell-bestätigung
// löst funktion aus, die Warenkorb löscht
function openDialog(){
    dialogConfirmation.showModal();
    deleteBasket();
};

function closeDialog(){
    dialogConfirmation.close();
};

// #endregion