const Resource = require("../models/Resource");

// Create Resource
const createResource = async (req, res) => {
    try {
        const resource = await Resource.create(req.body);
        res.status(201).json(resource);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Resources
const getResources = async (req, res) => {
    try {
        const resources = await Resource.find();
        res.status(200).json(resources);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Resource
const updateResource = async (req, res) => {
    try {
        const updatedResource = await Resource.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedResource) {
            return res.status(404).json({ message: "Resource not found" });
        }

        res.status(200).json(updatedResource);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Resource
const deleteResource = async (req, res) => {
    try {
        const deletedResource = await Resource.findByIdAndDelete(req.params.id);

        if (!deletedResource) {
            return res.status(404).json({ message: "Resource not found" });
        }

        res.status(200).json({ message: "Resource deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createResource,
    getResources,
    updateResource,
    deleteResource,
};