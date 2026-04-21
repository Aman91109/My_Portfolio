const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected to seed data');
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

const seedProjects = [
    {
        title: "AgroVaani",
        description: "Agricultural advisory system using AI and Machine Learning.",
        techStack: ["Python", "Machine Learning"],
        githubLink: "https://github.com/Aman91109/AgroVaani",
        liveDemoLink: "https://agrovaanii.lovable.app"
    },
    {
        title: "Crop Disease Detection",
        description: "Computer vision platform for identifying and diagnosing crop afflictions.",
        techStack: ["Python", "OpenCV", "Deep Learning"],
        githubLink: "https://github.com/Aman91109/Crop-Disease-Detection-System",
        liveDemoLink: "#"
    },
    {
        title: "Medical Insurance Cost Prediction",
        description: "Predictive model that estimates precise healthcare costs using regression.",
        techStack: ["Python", "Scikit-Learn", "Data Science"],
        githubLink: "https://github.com/Aman91109/Medical-Insurance-Cost-Prediction",
        liveDemoLink: "#"
    },
    {
        title: "Diabetes Prediction",
        description: "An AI diagnostic modeling tool to predict early-stage diabetes risks.",
        techStack: ["Python", "Pandas", "Analytics"],
        githubLink: "https://github.com/Aman91109/Diabetes_Prediction",
        liveDemoLink: "#"
    },
    {
        title: "News Feed Web App",
        description: "A Python-based realtime news aggregation application.",
        techStack: ["Python", "APIs"],
        githubLink: "https://github.com/Aman91109/news_feed_web_app.py",
        liveDemoLink: "#"
    }
];

const seedData = async () => {
    await connectDB();
    try {
        await Project.deleteMany();
        console.log('Old projects cleared...');
        await Project.insertMany(seedProjects);
        console.log('Database seeded with new projects!');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
