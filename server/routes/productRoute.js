const express = require("express");
const menael =  require("../middleware/menael");
const productControllre = require("../controllers/productController");
const router = express.Router();


router.get("/",productControllre.getAllProducts);
router.get("/product/:_id",productControllre.getProductById);
router.get("/:type",productControllre.getProductsByType);

router.use(menael)
router.delete("/:_id",productControllre.deleteProductById);
router.put("/",productControllre.updateProductById);
router.post("/",productControllre.createProduct);

module.exports = router;