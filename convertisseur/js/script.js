const category = document.getElementById("category");
const amount = document.getElementById("amount");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const convertButton = document.getElementById("convert-button");
const swapButton = document.getElementById("swap-button");
const result = document.getElementById("result");
const errorMessage = document.getElementById("error-message");

// Unités disponibles pour chaque catégorie
const units = {
    length: ["Mètre", "Kilomètre", "Centimètre"],
    weight: ["Kilogramme", "Gramme", "Tonne"],
    temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

// Remplir les listes des unités
function updateUnits() {
    const selectedCategory = category.value;

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    units[selectedCategory].forEach(function(unit) {
        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    });

    toUnit.selectedIndex = 1;
    result.textContent = "Le résultat apparaîtra ici.";
    errorMessage.textContent = "";
}

// Conversion de longueur
function convertLength(value, from, to) {
    const factors = {
        "Mètre": 1,
        "Kilomètre": 1000,
        "Centimètre": 0.01
    };

    return value * factors[from] / factors[to];
}

// Conversion de poids
function convertWeight(value, from, to) {
    const factors = {
        "Kilogramme": 1,
        "Gramme": 0.001,
        "Tonne": 1000
    };

    return value * factors[from] / factors[to];
}

// Conversion de température
function convertTemperature(value, from, to) {
    let celsius;

    if (from === "Celsius") {
        celsius = value;
    } else if (from === "Fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (to === "Celsius") {
        return celsius;
    } else if (to === "Fahrenheit") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// Effectuer la conversion
function convert() {
    const value = Number(amount.value);
    const from = fromUnit.value;
    const to = toUnit.value;
    const selectedCategory = category.value;

    errorMessage.textContent = "";

    if (amount.value.trim() === "" || !Number.isFinite(value)) {
        errorMessage.textContent = "Veuillez entrer une valeur valide.";
        return;
    }

    if (selectedCategory === "temperature" && value < -273.15 && from === "Celsius") {
        errorMessage.textContent = "Température inférieure au zéro absolu.";
        return;
    }

    let convertedValue;

    if (selectedCategory === "length") {
        convertedValue = convertLength(value, from, to);
    } else if (selectedCategory === "weight") {
        convertedValue = convertWeight(value, from, to);
    } else {
        convertedValue = convertTemperature(value, from, to);
    }

    result.textContent = value + " " + from + " = " +
        Number(convertedValue.toFixed(4)) + " " + to;
}

// Changer les unités
function swapUnits() {
    const temporaryUnit = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temporaryUnit;

    convert();
}

// Événements
category.addEventListener("change", updateUnits);
convertButton.addEventListener("click", convert);
swapButton.addEventListener("click", swapUnits);

// Initialisation
updateUnits();