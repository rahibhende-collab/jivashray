const fs = require('fs');

const writeDataToFileUsingfileSystem = () => {
    const animalsArray = [
        {
            animalName: "Max",
            description: "Friendly and energetic, loves playing fetch",
            price: 3500,
            stockQuantity: 1,
            category: "Dog"
        },
        {
            plantName: "Luna",
            description: "Calm and affectionate, loves cuddling",
            price: 4000,
            stockQuantity: 2,
            category: "Cat"
        }
    ];

    try {
        const dataString = JSON.stringify(animalsArray, null, 2);
        fs.writeFileSync('animalsData.json', dataString);
        console.log("Data has been written to animalsData.json");
    } catch (error) {
        console.error("Error writing to animalsData.json:", error);
    }
};

const readDataAndPrintUsingfileSystem = () => {
    try {
        const rawData = fs.readFileSync('animalsData.json', 'utf-8');
        const readData = JSON.parse(rawData);

        readData.forEach((animal) => {
            console.log("Animal Info:", animal);
        });
    } catch (error) {
        console.error("Error reading from animalsData.json:", error);
    }
};

module.exports = {
    writeDataToFileUsingfileSystem,
    readDataAndPrintUsingfileSystem
};
