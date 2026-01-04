function suggestFood() {

    let foodType = document.getElementById("foodType").value;
    let taste = document.getElementById("taste").value;
    let time = document.getElementById("time").value;

    let suggestion = "";

    if (foodType === "veg" && taste === "spicy" && time === "lunch") {
        suggestion = "Paneer Tikka 🌶️";
    }
    else if (foodType === "veg" && time === "breakfast") {
        suggestion = "Aloo Paratha 🫓";
    }
    else if (foodType === "nonveg" && time === "lunch") {
        suggestion = "Chicken Biryani 🍗";
    }
    else if (foodType === "nonveg" && taste === "spicy") {
        suggestion = "Spicy Chicken Karahi 🔥";
    }
    else if (time === "dinner") {
        suggestion = "Rice with Curry 🍛";
    }
    else {
        suggestion = "Fresh Salad 🥗";
    }

    document.getElementById("result").innerHTML =
        "Recommended Food: " + suggestion;
}
