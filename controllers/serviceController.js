const mongoose = require("mongoose");

const ServiceModel = require("../model/service");

const serviceList = async (req, res) => {
  const services = await ServiceModel.find().sort({ createdAt: -1 });

  res.json({
    success: true,
    services,
  });
};

const serviceCreate = async (req, res) => {
  try {
    const { name, description } = req.body;

    // validation
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Service name is required",
      });
    }

    // check duplicate
    const existingService = await ServiceModel.findOne({ name });

    if (existingService) {
      return res.status(409).json({
        success: false,
        message: "Service already exists",
      });
    }

    // create service
    const newService = await ServiceModel.create({
      name: name.trim(),
      description,
      createdBy: req.user?.id, // from JWT middleware
    });

    return res.status(201).json({
      success: true,
      message: "Service Added successfully",
      service: newService,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create service",
    });
  }
};

const serviceUpdate = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Service name required",
      });
    }

    const updatedService = await ServiceModel.findByIdAndUpdate(
      id,
      { name, description: description || null },
      { returnDocument: "after" },
    );

    if (!updatedService) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.json({
      success: true,
      service: updatedService,
      message: "Service has been updated",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update service",
    });
  }
};

const serviceDelete = async (req, res) => {
  try {
    const { id } = req.params;
    // validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    const deletedService = await ServiceModel.findByIdAndDelete(id);

    if (!deletedService) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service deleted successfully",
      service: deletedService,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete service",
    });
  }
};

module.exports = {
  serviceCreate,
  serviceList,
  serviceUpdate,
  serviceDelete,
};
