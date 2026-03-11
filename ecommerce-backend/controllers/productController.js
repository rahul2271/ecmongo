// // controllers/productController.js
// const Product = require('../models/Product');

// // Fetch all products (for the dashboard)
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching products', error: error.message });
//   }
// };

// // Create a product (Admin only later, open for now to test)
// exports.createProduct = async (req, res) => {
//   try {
//     const newProduct = new Product(req.body);
//     const savedProduct = await newProduct.save();
//     res.status(201).json(savedProduct);
//   } catch (error) {
//     res.status(500).json({ message: 'Error creating product', error: error.message });
//   }
// };

// const Product = require('../models/Product');

// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching products', error: error.message });
//   }
// };

// // 🚀 UPGRADED: Handle Files + Gadget Specs
// exports.createProduct = async (req, res) => {
//   try {
//     let { name, description, price, discountPrice, category, stock } = req.body;
    
//     // Because we are using FormData, Arrays come in as JSON strings. We must parse them.
//     let specs = req.body.specs ? JSON.parse(req.body.specs) : [];
//     let features = req.body.features ? JSON.parse(req.body.features) : [];
//     let imageUrls = req.body.imageUrls ? JSON.parse(req.body.imageUrls) : []; // Web URLs

//     // Check for PC Uploads (Files)
//     if (req.files) {
//       if (req.files.images) {
//         // Map the uploaded files to our local server URL
//         const uploadedImages = req.files.images.map(file => `http://localhost:5000/uploads/${file.filename}`);
//         imageUrls = [...imageUrls, ...uploadedImages]; // Combine Web URLs with PC Uploads
//       }
//       if (req.files.banners) {
//         const uploadedBanners = req.files.banners.map(file => `http://localhost:5000/uploads/${file.filename}`);
//         req.body.banners = uploadedBanners;
//       }
//     }

//     const newProduct = new Product({
//       name, description, price, discountPrice, category, stock,
//       specs, features, images: imageUrls, banners: req.body.banners || []
//     });

//     const savedProduct = await newProduct.save();
//     res.status(201).json(savedProduct);
//   } catch (error) {
//     console.error("Product Creation Error:", error);
//     res.status(500).json({ message: 'Error creating product', error: error.message });
//   }
// };

// // Fetch a single product by ID
// exports.getProductById = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (product) {
//       res.status(200).json(product);
//     } else {
//       res.status(404).json({ message: 'Product not found' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching product', error: error.message });
//   }
// };

// // Update Product (Edit Price, Stock, Name, etc.)
// exports.updateProduct = async (req, res) => {
//   try {
//     const productId = req.params.id;
//     const existingProduct = await Product.findById(productId);
//     if (!existingProduct) return res.status(404).json({ message: "Product not found" });

//     // 1. Process Text Fields
//     let updateData = { ...req.body };

//     // 2. Parse Complex JSON Arrays from FormData
//     if (req.body.specs) updateData.specs = JSON.parse(req.body.specs);
//     if (req.body.features) updateData.features = JSON.parse(req.body.features);
    
//     // 3. Handle Images: Start with the images the admin chose to KEEP
//     let finalImages = req.body.existingImages ? JSON.parse(req.body.existingImages) : [];
    
//     // 4. Handle Banners: Start with existing banners
//     updateData.banners = existingProduct.banners;

//     // 5. Check for NEW uploaded files (from PC)
//     if (req.files) {
//       if (req.files.images) {
//         // Process new local image uploads
//         const uploadedImages = req.files.images.map(file => `http://localhost:5000/uploads/${file.filename}`);
//         finalImages = [...finalImages, ...uploadedImages]; // Merge kept images with new ones
//       }
//       if (req.files.banners) {
//         // Process new banner uploads
//         updateData.banners = req.files.banners.map(file => `http://localhost:5000/uploads/${file.filename}`);
//       }
//     }

//     // Assign the merged images array
//     updateData.images = finalImages;

//     // 6. Perform the DB Update
//     const updatedProduct = await Product.findByIdAndUpdate(
//       productId,
//       { $set: updateData },
//       { new: true, runValidators: true } // Return new doc and run schema validation
//     );

//     res.status(200).json(updatedProduct);
//   } catch (error) {
//     console.error("Advanced Update Error:", error);
//     res.status(500).json({ message: 'Server error updating product', error: error.message });
//   }
// };

// // Delete Product
// exports.deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) {
//       return res.status(404).json({ message: 'Product not found' });
//     }
//     await Product.findByIdAndDelete(req.params.id);
//     res.status(200).json({ message: 'Product deleted successfully' });
//   } catch (error) {
//     console.error("Delete Error:", error);
//     res.status(500).json({ message: 'Error deleting product', error: error.message });
//   }
// };



// const Product = require('../models/Product');

// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching products', error: error.message });
//   }
// };

// // 🚀 UPGRADED: Handle Files + Gadget Specs + Brand & Best Seller
// exports.createProduct = async (req, res) => {
//   try {
//     // 🚀 ADDED: Extract brand and isBestSeller
//     let { name, description, price, discountPrice, category, stock, brand, isBestSeller } = req.body;
    
//     // Because we are using FormData, Arrays come in as JSON strings. We must parse them.
//     let specs = req.body.specs ? JSON.parse(req.body.specs) : [];
//     let features = req.body.features ? JSON.parse(req.body.features) : [];
//     let imageUrls = req.body.imageUrls ? JSON.parse(req.body.imageUrls) : []; // Web URLs

//     // 🚀 ADDED: Convert string 'true'/'false' from FormData to actual boolean
//     const isBestSellerBool = isBestSeller === 'true';

//     // Check for PC Uploads (Files)
//     if (req.files) {
//       if (req.files.images) {
//         // Map the uploaded files to our local server URL
//         const uploadedImages = req.files.images.map(file => `http://localhost:5000/uploads/${file.filename}`);
//         imageUrls = [...imageUrls, ...uploadedImages]; // Combine Web URLs with PC Uploads
//       }
//       if (req.files.banners) {
//         const uploadedBanners = req.files.banners.map(file => `http://localhost:5000/uploads/${file.filename}`);
//         req.body.banners = uploadedBanners;
//       }
//     }

//     const newProduct = new Product({
//       name, description, price, discountPrice, category, stock, 
//       brand, isBestSeller: isBestSellerBool, // 🚀 Saved here
//       specs, features, images: imageUrls, banners: req.body.banners || []
//     });

//     const savedProduct = await newProduct.save();
//     res.status(201).json(savedProduct);
//   } catch (error) {
//     console.error("Product Creation Error:", error);
//     res.status(500).json({ message: 'Error creating product', error: error.message });
//   }
// };

// // Fetch a single product by ID
// exports.getProductById = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (product) {
//       res.status(200).json(product);
//     } else {
//       res.status(404).json({ message: 'Product not found' });
//     }
//   } catch (error) {
//     res.status(500).json({ message: 'Error fetching product', error: error.message });
//   }
// };

// // Update Product (Edit Price, Stock, Name, etc.)
// exports.updateProduct = async (req, res) => {
//   try {
//     const productId = req.params.id;
//     const existingProduct = await Product.findById(productId);
//     if (!existingProduct) return res.status(404).json({ message: "Product not found" });

//     // 1. Process Text Fields (This automatically captures `brand` from req.body)
//     let updateData = { ...req.body };

//     // 🚀 ADDED: Parse boolean for isBestSeller (FormData sends it as string)
//     if (req.body.isBestSeller !== undefined) {
//       updateData.isBestSeller = req.body.isBestSeller === 'true';
//     }

//     // 2. Parse Complex JSON Arrays from FormData
//     if (req.body.specs) updateData.specs = JSON.parse(req.body.specs);
//     if (req.body.features) updateData.features = JSON.parse(req.body.features);
    
//     // 3. Handle Images: Start with the images the admin chose to KEEP
//     let finalImages = req.body.existingImages ? JSON.parse(req.body.existingImages) : [];
    
//     // 4. Handle Banners: Start with existing banners
//     updateData.banners = existingProduct.banners;

//     // 5. Check for NEW uploaded files (from PC)
//     if (req.files) {
//       if (req.files.images) {
//         // Process new local image uploads
//         const uploadedImages = req.files.images.map(file => `http://localhost:5000/uploads/${file.filename}`);
//         finalImages = [...finalImages, ...uploadedImages]; // Merge kept images with new ones
//       }
//       if (req.files.banners) {
//         // Process new banner uploads
//         updateData.banners = req.files.banners.map(file => `http://localhost:5000/uploads/${file.filename}`);
//       }
//     }

//     // Assign the merged images array
//     updateData.images = finalImages;

//     // 6. Perform the DB Update
//     const updatedProduct = await Product.findByIdAndUpdate(
//       productId,
//       { $set: updateData },
//       { new: true, runValidators: true } // Return new doc and run schema validation
//     );

//     res.status(200).json(updatedProduct);
//   } catch (error) {
//     console.error("Advanced Update Error:", error);
//     res.status(500).json({ message: 'Server error updating product', error: error.message });
//   }
// };

// // Delete Product
// exports.deleteProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) {
//       return res.status(404).json({ message: 'Product not found' });
//     }
//     await Product.findByIdAndDelete(req.params.id);
//     res.status(200).json({ message: 'Product deleted successfully' });
//   } catch (error) {
//     console.error("Delete Error:", error);
//     res.status(500).json({ message: 'Error deleting product', error: error.message });
//   }
// };


const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
};

// 🚀 UPGRADED: Handle Files + Specs + Brand + Best Seller + SEO
exports.createProduct = async (req, res) => {
  try {
    // 🚀 ADDED SEO FIELDS TO EXTRACTION
    let { 
      name, description, price, discountPrice, category, 
      stock, brand, isBestSeller, seoTitle, seoDescription, seoKeywords 
    } = req.body;
    
    let specs = req.body.specs ? JSON.parse(req.body.specs) : [];
    let features = req.body.features ? JSON.parse(req.body.features) : [];
    let imageUrls = req.body.imageUrls ? JSON.parse(req.body.imageUrls) : [];

    const isBestSellerBool = isBestSeller === 'true';

    if (req.files) {
      if (req.files.images) {
        const uploadedImages = req.files.images.map(file => `http://localhost:5000/uploads/${file.filename}`);
        imageUrls = [...imageUrls, ...uploadedImages];
      }
      if (req.files.banners) {
        req.body.banners = req.files.banners.map(file => `http://localhost:5000/uploads/${file.filename}`);
      }
    }

    const newProduct = new Product({
      name, 
      description, 
      price, 
      discountPrice, 
      category, 
      stock, 
      brand, 
      isBestSeller: isBestSellerBool,
      specs, 
      features, 
      images: imageUrls, 
      banners: req.body.banners || [],
      // 🚀 SAVE SEO DATA (with fallbacks)
      seoTitle: seoTitle || name,
      seoDescription: seoDescription || description.substring(0, 160),
      seoKeywords: seoKeywords || ""
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    console.error("Product Creation Error:", error);
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error: error.message });
  }
};

// 🚀 UPGRADED UPDATE: Now handles SEO updates
exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const existingProduct = await Product.findById(productId);
    if (!existingProduct) return res.status(404).json({ message: "Product not found" });

    let updateData = { ...req.body };

    if (req.body.isBestSeller !== undefined) {
      updateData.isBestSeller = req.body.isBestSeller === 'true';
    }

    if (req.body.specs) updateData.specs = JSON.parse(req.body.specs);
    if (req.body.features) updateData.features = JSON.parse(req.body.features);
    
    let finalImages = req.body.existingImages ? JSON.parse(req.body.existingImages) : [];
    updateData.banners = existingProduct.banners;

    if (req.files) {
      if (req.files.images) {
        const uploadedImages = req.files.images.map(file => `http://localhost:5000/uploads/${file.filename}`);
        finalImages = [...finalImages, ...uploadedImages];
      }
      if (req.files.banners) {
        updateData.banners = req.files.banners.map(file => `http://localhost:5000/uploads/${file.filename}`);
      }
    }

    updateData.images = finalImages;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("Advanced Update Error:", error);
    res.status(500).json({ message: 'Server error updating product', error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
};