const Company = require("../models/Company");

// @desc    Create company profile
// @route   POST /api/companies
// @access  Private (employer only)
const createCompany = async (req, res, next) => {
  try {
    const existing = await Company.findOne({ owner: req.user._id });
    if (existing) {
      return res.status(400).json({ message: "You already have a company profile" });
    }

    const company = await Company.create({ ...req.body, owner: req.user._id });
    res.status(201).json(company);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all companies
// @route   GET /api/companies
// @access  Public
const getCompanies = async (req, res, next) => {
  try {
    const companies = await Company.find().populate("owner", "name email");
    res.json(companies);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single company
// @route   GET /api/companies/:id
// @access  Public
const getCompanyById = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id).populate("owner", "name email");
    if (!company) return res.status(404).json({ message: "Company not found" });
    res.json(company);
  } catch (error) {
    next(error);
  }
};

// @desc    Update company profile
// @route   PUT /api/companies/:id
// @access  Private (owner only)
const updateCompany = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: "Company not found" });

    if (company.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this company" });
    }

    Object.assign(company, req.body);
    if (req.file) {
      company.logo = `/uploads/${req.file.filename}`;
    }
    await company.save();

    res.json(company);
  } catch (error) {
    next(error);
  }
};

module.exports = { createCompany, getCompanies, getCompanyById, updateCompany };
