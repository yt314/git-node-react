import React, { useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../../features/product/productApiSlice";
import { useAddProductToBasketMutation } from "../../features/basket/basketApiSlice";
import { Button } from "primereact/button";
import { Toast } from 'primereact/toast';

const SingleProduct = () => {
  const { _id } = useParams();
  const [addProductToBasket, { isLoading: isAdding, isSuccess: isAddSuccess, isError: isAddError, error: addError }] = useAddProductToBasketMutation();
  const { data: product, isLoading, isError, error } = useGetProductByIdQuery(_id);
  const toast = useRef(null);

  const addToBasket = () => {
    addProductToBasket(_id);
  };

  useEffect(() => {
    if (isAddSuccess) {
      toast.current.show({
        severity: 'success',
        summary: 'הצלחה!',
        detail: 'המוצר נוסף לסל בהצלחה!',
        life: 3000
      });
    }

    if (isAddError) {
      toast.current.show({
        severity: 'error',
        summary: 'שגיאה',
        detail: `שגיאה בהוספת המוצר לסל: ${addError?.data?.message || addError?.error || 'שגיאה לא ידועה'}`,
        life: 5000
      });
    }
  }, [isAddSuccess, isAddError, addError]);

  if (isLoading) {
    return (
      <div className="flex justify-content-center align-items-center min-h-screen text-3xl font-bold text-primary">
        טוען מוצר...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-content-center align-items-center min-h-screen text-red-500 text-xl">
        שגיאה: {error.data?.message || error.error || "שגיאה לא ידועה"}
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-7 flex justify-content-center bg-gray-50">
      <Toast ref={toast} />
      <div className="grid w-full md:w-10 lg:w-9 xl:w-8 surface-card shadow-4 border-round-3xl overflow-hidden rtl">
        <div className="col-12 md:col-6 flex flex-column gap-4 p-5">
          <h1 className="text-4xl font-bold text-900">{product.name}</h1>
          <p className="text-lg text-700">{product.description}</p>

            <p>{product.countryOfOrigin}</p>
            <p>{product.type}</p>
            <p>{product.color}</p>

          <div className="mt-auto flex flex-column gap-3">
            <span className="text-3xl font-semibold text-pink-500">
              ₪{product.price}
            </span>

            <Button
              label={product.amount === 0 ? "אזל מהמלאי" : "הוסף לסל"}
              icon="pi pi-shopping-cart"
              className="p-button-lg w-full p-button-rounded custom-buy-button"
              disabled={product.amount === 0 || isAdding}
              onClick={addToBasket} />
          </div>
        </div>

        <div className="col-12 md:col-6 flex justify-content-center align-items-center p-4 bg-pink-50">
          <img
            src={`http://localhost:2222/${product.picture}`}
            alt={product.name}
            className="w-full max-w-25rem border-round-2xl shadow-3"
            style={{ objectFit: "cover", maxHeight: "480px" }} />
        </div>
      </div>

      <style>{`
        .custom-buy-button {
          background: linear-gradient(90deg, #ead0ca, #fda085);
          border: none;
          color: white;
          transition: all 0.3s ease;
        }
        .custom-buy-button:hover {
          transform: scale(1.02);
          box-shadow: 0 4px 12px rgba(255, 106, 139, 0.4);
        }

        @media screen and (max-width: 768px) {
          .rtl {
            flex-direction: column-reverse;
          }
        }
      `}</style>
    </div>
  );
};

export default SingleProduct;
