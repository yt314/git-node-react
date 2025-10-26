import { useGetProductsByTypeQuery } from "../../features/product/productApiSlice"
import { useParams, useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { classNames } from 'primereact/utils';



const Search = () => {
    const { type } = useParams();
    const [liked, setLiked] = useState([]);
    const [layout, setLayout] = useState('grid');

    const navigate = useNavigate()
    const {
        data: product,
        isLoading,
        isError,
        error } = useGetProductsByTypeQuery(type)


    if (isLoading) return <h1>Loading</h1>
    if (isError) return <h2>אירעה שגיאה: {error.data?.message || error.error || 'שגיאה לא ידועה'}</h2>

    const add = (_id) => {
        navigate(`/product/${_id}`)
    }
    const listItem = (product, index) => {
        return (
            <div className="col-12" key={product._id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`http://localhost:2222//${product.picture}`} alt={product.name} />
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{product.name}</div>
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">{product.type}</span>
                                </span>
                                 
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold">₪{product.price}</span>
                            <Button icon="pi pi-search" className="p-button-rounded buttons" onClick={() => add(product._id)}></Button>
                            <Button 
                            icon={liked.includes(product._id) ? "pi pi-heart-fill" : "pi pi-heart"}
                            className={`p-button-rounded heart-button ${liked.includes(product._id) ? "liked" : ""}`}
                            onClick={() => {setLiked(p => p.includes(product._id) ? p.filter(id => id !== product._id) : [...p, product._id] )}}/> 
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const gridItem = (product) => {
        return (
            <div className="col-12 sm:col-6 lg:col-12 xl:col-3 p-3" key={product._id}>
                <div className="p-4 border-1 surface-border surface-card border-round-xl">
                    <div className="flex flex-wrap align-items-center justify-content-between gap-2">
                        <div className="flex align-items-center gap-2">
                            <i className="pi pi-tag"></i>
                            <span className="font-semibold">{product.type}</span>
                        </div>
                 <Button 
                  icon={liked.includes(product._id) ? "pi pi-heart-fill" : "pi pi-heart"}
                  className={`p-button-rounded heart-button ${liked.includes(product._id) ? "liked" : ""}`}
                  onClick={() => {setLiked(p => p.includes(product._id) ? p.filter(id => id !== product._id) : [...p, product._id] )}}/>                    </div>
                    <div className="flex flex-column align-items-center gap-3 py-5"> 
                        <img className="w-full shadow-3 border-round-xl" 
                            src={`http://localhost:2222/${product.picture}`}
                            alt={product.name}
                            style={{ height: '450px', objectFit: 'cover' }} 
                        />
                        <div className="text-2xl font-bold">{product.name}</div>
                    </div>
                    <div className="flex align-items-center justify-content-between">
                        <span className="text-2xl font-semibold">₪{product.price}</span>
                        <Button icon="pi pi-search" className="p-button-rounded buttons" onClick={() => add(product._id)}></Button>
                    </div>
                </div>
            </div>
        );
    };

    const itemTemplate = (product, layout, index) => {
        if (!product) {
            return;
        }

        if (layout === 'list') return listItem(product, index);
        else if (layout === 'grid') return gridItem(product);
    };

    const listTemplate = (products, layout) => {
        return <div className="grid grid-nogutter">{products.map((product, index) => itemTemplate(product, layout, index))}</div>;
    };

    const header = () => {
        return (
            <div className="flex justify-content-end">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
            </div>
        );
    };

    return (<>
        <style type='text/css'>
            {`
               .buttons {
                background-color: #ead0ca;
                border: 2px solid #ead0ca;
                box-shadow: 0 0 8px #ead0ca, 0 0 15px #ead0ca;
            }
                .buttons:hover {
                box-shadow: 0 0 10px #ff4d6d;
            }

               .heart-button {
                background-color: #ead0ca;
                border: 2px solid #ead0ca;
                box-shadow: 0 0 8px #ead0ca, 0 0 15px #ead0ca;
                transition: all 0.3s ease;
            }

               .heart-button:hover {
                box-shadow: 0 0 10px #ff4d6d;
            }

               .heart-button.liked {
                color: #ff4d6d;
            }
            `}
        </style>     
        <div className="card">
            <DataView value={product} listTemplate={listTemplate} layout={layout} header={header()} />
        </div>
    </>)


}

export default Search




