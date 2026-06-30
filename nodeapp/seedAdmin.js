require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/user');
const fs = require('fs');
const path = require('path');

const seedAdminDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/petadoption');
        console.log("Connected to MongoDB for seeding.");

        const adminExists = await User.findOne({ email: 'admin@gmail.com' });
        if (!adminExists) {
            await User.create({
                username: 'Admin',
                email: 'admin@gmail.com',
                mobileNumber: '0000000000',
                password: 'admin123',
                userRole: 'admin'
            });
            console.log("Admin user seeded in MongoDB successfully.");
        } else {
            console.log("Admin user already exists in MongoDB.");
        }
    } catch (err) {
        console.error("Error seeding MongoDB:", err.message);
    } finally {
        mongoose.disconnect();
    }
};

const seedAdminFs = () => {
    try {
        const dataFilePath = path.join(__dirname, 'usersData.json');
        let usersData = [];
        if (fs.existsSync(dataFilePath)) {
            const rawData = fs.readFileSync(dataFilePath, 'utf-8');
            if (rawData) {
                usersData = JSON.parse(rawData);
            }
        }

        const adminExists = usersData.find(u => u.email === 'admin@gmail.com');
        if (!adminExists) {
            usersData.push({
                id: "admin-id-001",
                username: 'Admin',
                email: 'admin@gmail.com',
                mobileNumber: '0000000000',
                password: 'admin123',
                userRole: 'admin'
            });
            fs.writeFileSync(dataFilePath, JSON.stringify(usersData, null, 2));
            console.log("Admin user seeded in filesystem (usersData.json) successfully.");
        } else {
            console.log("Admin user already exists in filesystem (usersData.json).");
        }
    } catch (err) {
        console.error("Error seeding filesystem:", err.message);
    }
};

const runSeed = async () => {
    await seedAdminDb();
    seedAdminFs();
    console.log("Seeding complete.");
};

runSeed();
