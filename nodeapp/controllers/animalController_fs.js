const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'animalsData.json');
let animalsData = [];

// ✅ Safe Read (won’t crash if file missing or invalid)
try {
    if (fs.existsSync(dataFilePath)) {
        const rawData = fs.readFileSync(dataFilePath, 'utf-8');
        animalsData = rawData ? JSON.parse(rawData) : [];
    } else {
        // create file if not exists
        fs.writeFileSync(dataFilePath, '[]');
        animalsData = [];
    }
} catch (err) {
    console.error("❌ Error reading JSON file. Resetting data:", err.message);
    animalsData = [];
}

// ✅ Save function
const saveAnimalsData = () => {
    try {
        fs.writeFileSync(dataFilePath, JSON.stringify(animalsData, null, 2));
    } catch (err) {
        console.error("❌ Error saving JSON:", err.message);
    }
};

// ✅ Add Animal
const addAnimal_fs = (req, res) => {
    try {
        const { animalName, description, price, stockQuantity, category, coverImage } = req.body;

        if (!animalName) {
            return res.status(400).json({ error: true, message: "Animal name is required" });
        }

        const existingAnimal = animalsData.find(a => a.animalName === animalName);
        if (existingAnimal) {
            return res.status(400).json({ error: true, message: 'Animal already exists' });
        }

        const newAnimal = {
            id: Date.now().toString(),
            animalName,
            description,
            price,
            stockQuantity,
            category,
            coverImage
        };

        animalsData.push(newAnimal);
        saveAnimalsData();

        return res.status(201).json({
            error: false,
            message: 'Animal Added Successfully',
            data: newAnimal
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ Get All Animals
const getAllAnimals_fs = (req, res) => {
    try {
        return res.status(200).json({
            error: false,
            message: 'All Animals fetched successfully',
            data: animalsData
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ Get Animal By ID
const getAnimalById_fs = (req, res) => {
    try {
        const { id } = req.params;

        const animal = animalsData.find(a => a.id === id);

        if (!animal) {
            return res.status(404).json({
                error: true,
                message: `No animal found with ID ${id}`
            });
        }

        return res.status(200).json({
            error: false,
            message: 'Animal found',
            data: animal
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ Delete Animal
const deleteAnimalById_fs = (req, res) => {
    try {
        const { id } = req.params;

        const index = animalsData.findIndex(a => a.id === id);

        if (index === -1) {
            return res.status(404).json({
                error: true,
                message: `No animal found with ID ${id}`
            });
        }

        const deletedAnimal = animalsData.splice(index, 1)[0];
        saveAnimalsData();

        return res.status(200).json({
            error: false,
            message: 'Animal deleted successfully',
            data: deletedAnimal
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ✅ Export
module.exports = {
    addAnimal_fs,
    getAllAnimals_fs,
    getAnimalById_fs,
    deleteAnimalById_fs
};