const User = require("../models/User");
const Product = require("../models/Product");

//הצגת כל הסל
const getAllBasket = async (req, res) => {
    const user = await User.findById(req.user._id).populate('basket.product');
    if (!user) {
        return res.status(404).json({ message: "משתמש לא קיים." });
    }
    if (!user.basket || user.basket.length === 0) {
        return res.status(200).json({ message: "הסל ריק.", basket: [] });
    }

    res.status(200).json({ message: "הסל נטען בהצלחה.", basket: user.basket });
}

//מחיקת מוצר
const DeleteProductFromBasket = async (req, res) => {
    const { _id } = req.params;
    const UserProduct = await User.findById(req.user._id);
    if (!UserProduct) {
        return res.status(404).json({ message: "משתמש לא נמצא." });
    }
    UserProduct.basket = UserProduct.basket.filter(a => a.product != _id)
    await UserProduct.save()
    res.status(200).json({ message: "המוצר נמחק מהסל בהצלחה!", basket: UserProduct.basket });
};

//הוספת מוצר לסל
const AddProductToBasket = async (req, res) => {
    const { _id } = req.params
    const user = await User.findById(req.user._id)
    const product = await Product.findById(_id)
    if (!user) {
        return res.status(404).json({ message: "משתמש לא נמצא." });
    }
    if (!product) {
        return res.status(404).json({ message: "מוצר לא קיים." });
    }
    const item = user.basket.find(item => item.product.toString() === _id)
    if (item) {
        item.amount++
    }
    else {
        user.basket = [...user.basket, { product: _id, amount: 1 }]
    }
    await user.save()

    res.status(200).json({ message: "מוצר נוסף בהצלחה!" });
}

// עדכון כמות מוצר בסל
const UpdateProductAmountInBasket = async (req, res) => {
    const { _id } = req.params; 
    const { amount } = req.body;
    if (amount < 0) {
        return res.status(400).json({ message: "הכמות לא יכולה להיות קטנה מ-0." });
    }
    const user = await User.findById(req.user._id);
    if (!user) {
        return res.status(404).json({ message: "משתמש לא נמצא." });
    }

    const item = user.basket.findIndex(i => i.product.toString() === _id);

    if (amount === 0) {
        user.basket.splice(item, 1);
    } else {
        user.basket[item].amount = amount;
    }

    await user.save();
    res.status(200).json({ message: "המוצר עודכן בהצלחה!", basket: user.basket });
};

module.exports = { getAllBasket, DeleteProductFromBasket, AddProductToBasket, UpdateProductAmountInBasket  }