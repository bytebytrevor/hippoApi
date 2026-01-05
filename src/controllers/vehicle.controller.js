import Vehicle from "../models/Vehicle.js";
import Booking from "../models/Booking.js";

/************************* Get all vehicles by query ************************/
export const getAllVehicles = async (req, res) => {
  try {
    const { startDate, endDate, category, minPrice, maxPrice } = req.query;

    // 1. Build vehicle query
    const vehicleQuery = {
      isActive: true,
    };

    if (category) {
      vehicleQuery.category = category;
    }

    if (minPrice || maxPrice) {
      vehicleQuery.pricePerDay = {};
      if (minPrice) vehicleQuery.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) vehicleQuery.pricePerDay.$lte = Number(maxPrice);
    }

    // 2. Fetch vehicles
    let vehicles = await Vehicle.find(vehicleQuery);

    // 3. If no date filtering, return early
    if (!startDate || !endDate) {
      return res.status(200).json(vehicles);
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    // 4. Find bookings that overlap
    const overlappingBookings = await Booking.find({
      status: "approved",
      startDate: { $lte: end },
      endDate: { $gte: start },
    }).select("vehicleId");

    const unavailableVehicleIds = overlappingBookings.map(
      (b) => b.vehicleId.toString()
    );

    // 5. Filter out unavailable vehicles
    const availableVehicles = vehicles.filter(
      (vehicle) => !unavailableVehicleIds.includes(vehicle._id.toString())
    );
    
    return res.status(200).json(availableVehicles);
  } catch (error) {
    console.error("getAllVehicles error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

/************************* Get all vehicles ************************/
export const getAllVehiclesAdmin = async (req, res) => {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 });
    res.json(vehicles);
};

/************************* Get vehicle by id ************************/
export const getVehicleById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid vehicle ID" });
    }

    const vehicle = await Vehicle.findOne({
      _id: id,
      isAvailable: true,
    });

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    return res.status(200).json(vehicle);
  } catch (error) {
    console.error("getVehicleById error:", error);
    return res.status(500).json({ message: "Failed to fetch vehicle" });
  }
};


/************************* Create new vehicle ************************/
export const createVehicle = async (req, res) => {
  try {
    const {
      name,
      category,
      pricePerDay,      
      description,
      transmission,
      fuelType,
      seats,
      images,
    } = req.body;

    // Validation
    if (!name || !pricePerDay) {
      return res.status(400).json({
        message: "Vehicle name and price per day are required",
      });
    }

    const vehicle = await Vehicle.create({
      name,
      category,
      pricePerDay,
      description,
      transmission,
      fuelType,
      seats,
      images: images || [],
      isAvailable: true,
    });

    return res.status(201).json(vehicle);
  } catch (error) {
    console.error("createVehicle error:", error);
    return res.status(500).json({ message: "Failed to create vehicle" });
  }
};

/************************* Update vehicle ************************/
export const updateVehicle = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Validate MongoDB ObjectId
    if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid vehicle ID" });
    }

    // Find vehicle
    const vehicle = await Vehicle.findById(id);

    if (!vehicle || !vehicle.isActive) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    // Apply updates safely
    const allowedFields = [
      "name",
      "category",
      "pricePerDay",
      "description",
      "transmission",
      "fuelType",
      "seats",
      "images",
      "isAvailable",
    ];

    allowedFields.forEach((field) => {
      if (updates[field] !== undefined) {
        vehicle[field] = updates[field];
      }
    });

    await vehicle.save();

    return res.status(200).json(vehicle);
  } catch (error) {
    console.error("updateVehicle error:", error);
    return res.status(500).json({ message: "Failed to update vehicle" });
  }
};

