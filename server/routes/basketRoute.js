const express = require("express");
const verifyJWT = require("../middleware/verifyJWT");
const BasketControllre = require("../controllers/basketController");
const router = express.Router();

router.use(verifyJWT)
router.get('/:_id',BasketControllre.getAllBasket);
router.delete('/:_id',BasketControllre.DeleteProductFromBasket);
router.post('/:_id',BasketControllre.AddProductToBasket);
router.put('/:_id', BasketControllre.UpdateProductAmountInBasket);
module.exports = router;
