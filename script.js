
// #region class

class Meal {
    // #region properties

    img = "defaultImg";
    header = "defaultHeader";
    price = 0;
    ingredients = "defaultIngredients";
    inBasket = false;
    inBasketCounter = 0;
    iconAddToBasket = "defaultIcon";

    constructor(newImg, newHeader, newPrice, newIngredients, newInBasket,){
        this.img = newImg;
        this.header = newHeader;
        this.price = newPrice;
        this.ingredients = newIngredients;
        this.inBasket = newInBasket;
    }
}

// #endregion