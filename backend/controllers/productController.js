import Product from "../models/Product.js";
import Category from "../models/Category.js";

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const pageSize = Number(req.query.limit) || 12;
    const page = Number(req.query.page) || 1;
    
    const keyword = req.query.keyword
      ? { name: { $regex: req.query.keyword, $options: "i" } }
      : {};

    const category = req.query.category
      ? { category: req.query.category }
      : {};

    const active = { isActive: true };

    const query = {
      ...keyword,
      ...category,
      ...active
    };

    const count = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate("category", "name slug")
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort(req.query.sort || "-createdAt");

    res.json({
      products,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category", "name slug description");
    
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, category, stock, image, originalPrice, isFeatured } = req.body;

    const product = new Product({
      name,
      price,
      description,
      category,
      stock,
      image: image || "https://via.placeholder.com/400",
      originalPrice,
      isFeatured: isFeatured || false,
    });

    const createdProduct = await product.save();
    
    // Update category product count
    await Category.findByIdAndUpdate(category, {
      $inc: { productCount: 1 }
    });
    
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const { name, price, description, category, stock, image, originalPrice, isFeatured, isActive } = req.body;

    const product = await Product.findById(req.params.id);
    const oldCategory = product.category;

    if (product) {
      product.name = name || product.name;
      product.price = price || product.price;
      product.description = description || product.description;
      product.category = category || product.category;
      product.stock = stock !== undefined ? stock : product.stock;
      product.image = image || product.image;
      product.originalPrice = originalPrice || product.originalPrice;
      product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;
      product.isActive = isActive !== undefined ? isActive : product.isActive;

      const updatedProduct = await product.save();
      
      // Update category product counts if category changed
      if (category && category !== oldCategory.toString()) {
        await Category.findByIdAndUpdate(oldCategory, {
          $inc: { productCount: -1 }
        });
        await Category.findByIdAndUpdate(category, {
          $inc: { productCount: 1 }
        });
      }
      
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      const categoryId = product.category;
      await product.remove();
      
      // Update category product count
      await Category.findByIdAndUpdate(categoryId, {
        $inc: { productCount: -1 }
      });
      
      res.json({ message: "Product removed" });
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isFeatured: true, isActive: true })
      .populate("category", "name")
      .limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};