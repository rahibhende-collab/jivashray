const Animal = require('../models/animal');

const getAllAnimals = async (req, res) => {
    try {
        let query = {};
        if (req.query.breed) {
            query.breed = { $regex: req.query.breed, $options: 'i' };
        }
        const animals = await Animal.find(query);
        res.status(200).json(animals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAnimalById = async (req, res) => {
    try {
        const animal = await Animal.findById(req.params.id);
        if (!animal) {
            return res.status(404).json({ message: "Animal not found" });
        }
        res.status(200).json(animal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addAnimal = async (req, res) => {
    try {
        const newAnimal = await Animal.create(req.body);
        res.status(201).json({ message: "Successfully added animal", animal: newAnimal });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateAnimal = async (req, res) => {
    try {
        const updatedAnimal = await Animal.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedAnimal) {
            return res.status(404).json({ message: "Animal not found" });
        }
        res.status(200).json({ message: "Successfully updated animal", animal: updatedAnimal });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteAnimal = async (req, res) => {
    try {
        const deletedAnimal = await Animal.findByIdAndDelete(req.params.id);
        if (!deletedAnimal) {
            return res.status(404).json({ message: "Animal not found" });
        }
        res.status(200).json({ message: "Successfully deleted animal", animal: deletedAnimal });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllAnimals,
    getAnimalById,
    addAnimal,
    updateAnimal,
    deleteAnimal
};
