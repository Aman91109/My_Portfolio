const Project = require('../models/Project');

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

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getProjects = async (req, res) => {
    try {
        let projects = await Project.find();

        if (projects.length === 0) {
            await Project.insertMany(seedProjects);
            projects = await Project.find();
        }

        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getProjects
};
