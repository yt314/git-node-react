import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { removeToken } from "../../features/user/userSlice";
import { useSelector, useDispatch } from "react-redux";
import { useGetAllBasketQuery, useDeleteProductFromBasketMutation, useUpdateProductAmountInBasketMutation } from "../../features/basket/basketApiSlice";
import useUser from "../../features/user/useUser";
import { Sidebar } from "primereact/sidebar";
import { Button } from "primereact/button";
import { OrderList } from "primereact/orderlist";
import { Toolbar } from "primereact/toolbar";
import { InputNumber } from "primereact/inputnumber";

const Header = () => {
    const [visible, setVisible] = useState(false);
    const { isUserLoggedIn } = useSelector((state) => state.user);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLoggedOut = () => {
        dispatch(removeToken());
        navigate("/login");
    };

    const { _id, userName, roles, isLoggedIn } = useUser();

    const { data: basketData } = useGetAllBasketQuery(_id);

    const [DeleteProduct] = useDeleteProductFromBasketMutation();
    const [updateProductAmount] = useUpdateProductAmountInBasketMutation();

    const basketItems = basketData?.basket || [];

    const itemTemplate = (item) => {
        const product = item.product;
        if (!product) return null;

        const handleAmountChange = (e) => {
            const Amount = e.value;
            if (Amount === null || Amount < 0) return;
            updateProductAmount({ _id: product._id, amount: Amount });
        };

        return (
            <div className="flex flex-column gap-3 p-4 border-round-2xl shadow-3 bg-white mb-4 w-full sm:w-20rem">
                <img
                    src={`http://localhost:2222/${product.picture}`}
                    alt={product.name}
                    className="w-6rem h-6rem border-round-xl shadow-2 object-cover mx-auto" />
                <span className="text-xl font-bold text-center text-900">
                    {product.name}
                </span>
                <span className="text-sm text-center text-600">סוג: {product.type}</span>
                <span className="text-sm text-center text-600">צבע: {product.color}</span>
                <span className="text-sm text-center text-700"> מחיר ליחידה: ₪{product.price}</span>

                <div className="flex justify-content-center">
                    <InputNumber
                        style={{ backgroundImage: "linear-gradient(90deg, #fda085 , #ead0ca , #fda085, #ead0ca )", color: "black" }}
                        value={item.amount}
                        onValueChange={handleAmountChange}
                        showButtons
                        min={0}
                        buttonLayout="horizontal"
                        decrementButtonIcon="pi pi-minus"
                        incrementButtonIcon="pi pi-plus"
                        decrementButtonClassName="bg-pink-100 border-900 text-black"
                        incrementButtonClassName="bg-pink-100 border-900 text-black"
                        className="w-10rem p-inputnumber-sm border-round-md"
                        inputClassName="w-4rem text-center"/>
                </div>
                <span className="text-xl font-bold text-center text-pink-600"> סכ"ה: ₪{(item.amount || 0) * (product.price || 0)} </span>
                <div className="flex justify-content-center mt-2">
                    <Button icon="pi pi-trash" label="מחק מהסל" severity="danger" outlined size="small" className="p-button-sm bg-pink-100 text-black border-white" onClick={() => DeleteProduct(product._id)} style={{ backgroundImage: "linear-gradient(90deg, #fda085 , #ead0ca , #fda085, #ead0ca)", color: "black", }}/>
                </div>
            </div>
        );
    };

    const startContent = (
        <svg width="170" height="80" viewBox="0 0 35 35" fill="none">
            <NavLink to="/"><image href="http://localhost:2222/yLogo.png" x="-32" y="0" height="40" width="110"/></NavLink>
        </svg>
    );

    const centerContent = (
        <div className="flex flex-wrap align-items-center gap-3 text-white">
            <Sidebar visible={visible} onHide={() => setVisible(false)} className="w-full sm:w-22rem md:w-26rem lg:w-30rem xl:w-35rem">
                <div className="card flex flex-column align-items-center p-3">
                    <OrderList dataKey="product._id" value={basketItems} itemTemplate={itemTemplate} header="סל קניות" className="w-full" />

                    <div className="w-full mt-4 border-top-1 pt-3 surface-border">
                        <div className="justify-content-between text-xl font-bold mb-3 px-2">
                            <span>סכום לתשלום: </span>
                            <span className="text-pink-500">₪{basketItems.reduce((total, item) => total + (item.amount || 0) * (item.product?.price || 0), 0 )}</span>
                        </div>
                        <Button disabled style={{ backgroundImage: "linear-gradient(90deg, #ead0ca,  #fda085)", color: "black"}} label="לתשלום" icon="pi pi-credit-card" className="w-full p-button-lg p-button-rounded border-white" />
                    </div>
                </div>
            </Sidebar>

            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-10rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                <NavLink className="text-white no-underline text-2xl font-bold" to="/products/מטבח">מטבח</NavLink>
            </button>
            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-10rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                <NavLink className="text-white no-underline text-2xl font-bold" to="/products/סלון ואווירה">סלון ואווירה</NavLink>
            </button>
            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-10rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                <NavLink className="text-white no-underline text-2xl font-bold" to="/products/חדר רחצה">חדר רחצה</NavLink>
            </button>
            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-10rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                <NavLink className="text-white no-underline text-2xl font-bold" to="/products/שולחן ואירוח">שולחן ואירוח</NavLink>
            </button>
            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-10rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                <NavLink className="text-white no-underline text-2xl font-bold" to="/products">כל המוצרים</NavLink>
            </button>
            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-10rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                {roles === 'admin' && <NavLink className="text-white no-underline text-2xl font-bold" to="/admin">פעולות מנהל</NavLink>}
            </button>
        </div>
    );

    const endContent = (
        <div className="flex align-items-center gap-4">
            <span className="font-bold text-bluegray-50 text-2xl">{userName}</span>
            <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                {!isLoggedIn && (
                    <NavLink to="/login">
                        <i className="pi pi-user text-white" style={{ fontSize: "2rem" }}></i>
                    </NavLink>
                )}
            </button>
            {isUserLoggedIn && (<Button
                    className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200"
                    icon="pi pi-shopping-cart text-4xl" onClick={() => setVisible(true)} >
                    {basketItems.length > 0 && (<span className="ml-1 text-lg font-bold">{basketItems.length}</span>)}
                </Button>)}
            {isUserLoggedIn && (
                <button className="p-link inline-flex justify-content-center align-items-center text-white h-3rem w-3rem border-circle hover:bg-white-alpha-10 transition-all transition-duration-200">
                    <NavLink onClick={handleLoggedOut}><i className="pi pi-sign-out text-4xl text-white"></i></NavLink>
                </button>)}
        </div>
    );

    return (
        <Toolbar
            className="shadow-2 top-0 left-0 right-0 sticky z-5" start={endContent} center={centerContent} end={startContent} style={{ backgroundColor: "#ead0ca" }} />
    );
};

export default Header;