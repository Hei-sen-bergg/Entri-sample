const asyncHandler = require("../middleware/asyncHandler");
const Product = require("../models/productModel");

exports.getProducts = asyncHandler(async (req, res, next) => {
    const { name } = req.query;
    let products;

    if (name) {
      products = await Product.find({
        name: { $regex: name, $options: "i" },
        price: { $gt: 100 },
      });
    } else {
      products = await Product.find();
    }

    if (products.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }

    res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      products: products,
    });

  });

exports.getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id);
      if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res
      .status(200)
      .json({ message: "Product retrieved successfully", product: product });
  });

exports.createProduct = asyncHandler(async (req, res, next) => {

    const { name, price, category } = req.body;
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return res
        .status(400)
        .json({ success: false, message: "Product already exists" });
    }

    // const newProduct = new Product({
    //   name,
    //   price,
    //   category,
    // });

    // const savedProduct = await newProduct.save();

    const newProduct = await Product.create({
      name,
      price,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: newProduct,
    });
});

exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: product,
    });
  } catch (error) {
    next(error);
  }
};

exports.partialUpdateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({
      success: true,
      message: "Product partially updated successfully",
      product: product,
    });
    
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json({success: true, message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};
