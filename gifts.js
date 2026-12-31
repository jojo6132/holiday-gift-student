
let gifts = Number(prompt("How many gifts do you need to buy?"));

let budget = Number(prompt("How much money do you have in shekels?"));

let wrappingChoice = Number(prompt(
    "Which wrapping do you want? Enter 1 or 2.\n" +
    "1. Snowfall — printed paper, 2 shekels per gift\n" +
    "2. Golden Star — foil paper with ribbon, 5 shekels per gift"
));

let bagChoice = Number(prompt(
    "Which bag do you want? Enter 1 or 2.\n" +
    "1. Pine — green paper bag, 3 shekels per gift\n" +
    "2. Velvet — reusable fabric bag, 7 shekels per gift"
));



let giftPrice = 20;
let cheapestWrapping = 2;
let cheapestBag = 3;

let wrappingName;
let wrappingPrice;

let bagName;
let bagPrice;



if (wrappingChoice == 1) {
    wrappingName = "Snowfall";
    wrappingPrice = 2;
} else if (wrappingChoice == 2) {
    wrappingName = "Golden Star";
    wrappingPrice = 5;
}



if (bagChoice == 1) {
    bagName = "Pine";
    bagPrice = 3;
} else if (bagChoice == 2) {
    bagName = "Velvet";
    bagPrice = 7;
}



if (gifts < 1 || budget < 0 ||
    (wrappingChoice != 1 && wrappingChoice != 2) ||
    (bagChoice != 1 && bagChoice != 2)) {

    alert("Invalid input");

} else {



    let minimumCost = gifts * (giftPrice + cheapestWrapping + cheapestBag);

    let costPerGift = giftPrice + wrappingPrice + bagPrice;

    let selectedCost = gifts * costPerGift;



    console.log("HOLIDAY GIFT RECEIPT");
    console.log("--------------------");
    console.log("Number of gifts: " + gifts);
    console.log("Budget: " + budget + " shekels");
    console.log("Gift price: " + giftPrice + " shekels");
    console.log("Wrapping: " + wrappingName);
    console.log("Wrapping price: " + wrappingPrice + " shekels");
    console.log("Bag: " + bagName);
    console.log("Bag price: " + bagPrice + " shekels");
    console.log("Cost per packaged gift: " + costPerGift + " shekels");
    console.log("Minimum order total: " + minimumCost + " shekels");
    console.log("Selected order total: " + selectedCost + " shekels");


    if (budget > selectedCost || budget == selectedCost) {

        alert(
            "Yes!\n" +
            "Selected total: " + selectedCost + " shekels\n" +
            "Minimum total: " + minimumCost + " shekels\n" +
            "Money left: " + (budget - selectedCost) + " shekels."
        );

    } else if (budget > minimumCost || budget == minimumCost) {

        alert(
            "Yes, with cheaper packaging.\n" +
            "Selected total: " + selectedCost + " shekels\n" +
            "Minimum total: " + minimumCost + " shekels\n" +
            "You need " + (selectedCost - budget) + " more shekels for your choices.\n" +
            "Try Snowfall wrapping and Pine bags."
        );

    } else {

        alert(
            "No.\n" +
            "Minimum total: " + minimumCost + " shekels\n" +
            "You need " + (minimumCost - budget) + " more shekels, even with the cheapest packaging."
        );
    }
}

// ASSIGNMENT REFLECTION:
// With a budget of 125, the shopper can afford the minimum cost of 125.
// With a budget of 124, the shopper is 1 shekel short.
// I used Number() to convert prompt answers into numbers.
