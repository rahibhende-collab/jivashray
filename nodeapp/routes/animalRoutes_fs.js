const express = require('express');
const router = express.Router();
const animalController = require('../controllers/animalController_fs');

router.post('/addAnimal_fs', animalController.addAnimal_fs);
router.get('/getAllAnimals_fs', animalController.getAllAnimals_fs);
router.get('/getAnimalById_fs/:id', animalController.getAnimalById_fs);
router.delete('/deleteAnimalById_fs/:id', animalController.deleteAnimalById_fs);

module.exports = router;