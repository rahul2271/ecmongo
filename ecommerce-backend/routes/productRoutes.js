// // routes/productRoutes.js
// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// // const { getProducts, createProduct, getProductById } = require('../controllers/productController'); // 🚀 IMPORT ADDED HERE
// const { getProducts, createProduct, getProductById, updateProduct, deleteProduct } = require('../controllers/productController');
// // Set up Multer to save files to the 'uploads' folder
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/');
//   },
//   filename: function (req, file, cb) {
//     // Add a timestamp so files with the same name don't overwrite each other
//     cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
//   }
// });
// const upload = multer({ storage: storage });

// router.get('/', getProducts);
// router.get('/:id', getProductById); // 🚀 NEW ROUTE ADDED HERE FOR SINGLE PRODUCT

// // We tell multer to look for 'images' and 'banners' files coming from the PC
// router.post('/', upload.fields([
//   { name: 'images', maxCount: 5 }, 
//   { name: 'banners', maxCount: 2 }
// ]), createProduct);

// router.put('/:id', updateProduct);
// router.delete('/:id', deleteProduct);

// module.exports = router;

// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    getProducts, 
    createProduct, 
    getProductById, 
    updateProduct, 
    deleteProduct 
} = require('../controllers/productController'); 
const { isAdmin } = require('../middleware/authMiddleware'); // 🚀 IMPORT SECURITY MIDDLEWARE

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});
const upload = multer({ storage: storage });

// PUBLIC ROUTES (Anyone can view products)
router.get('/', getProducts);
router.get('/:id', getProductById); 

// 🚀 SECURE ADMIN ROUTES (Only Admins can modify the store)
// We pass isAdmin before the controller to check for permissions

// CREATE
router.post('/', 
    isAdmin, 
    upload.fields([
      { name: 'images', maxCount: 5 }, 
      { name: 'banners', maxCount: 2 }
    ]), 
    createProduct
);

// UPDATE
router.put('/:id', 
    isAdmin, 
    upload.fields([
      { name: 'images', maxCount: 5 }, 
      { name: 'banners', maxCount: 2 }
    ]), 
    updateProduct
);

// DELETE
router.delete('/:id', isAdmin, deleteProduct);

module.exports = router;