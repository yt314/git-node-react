import React, { useState, useEffect, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useGetAllProductsQuery, useCreateProductMutation, useUpdateProductByIdMutation, useDeleteProductByIdMutation } from '../../features/product/productApiSlice';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { RadioButton } from 'primereact/radiobutton';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { useParams } from 'react-router-dom';
import useUser from '../../features/user/useUser';



const AdminCrud = () => {
    const { _id } = useParams();

    let emptyProduct = {
        _id: null,
        name: '',
        picture: '',
        description: '',
        type: null,
        price: 0,
        amount: 0,
        color: '',
        countryOfOrigin: '',
    };

    const [products, setProducts] = useState(null);
    const [productDialog, setProductDialog] = useState(false);
    const [deleteProductDialog, setDeleteProductDialog] = useState(false);
    const [deleteProductsDialog, setDeleteProductsDialog] = useState(false);
    const [product, setProduct] = useState(emptyProduct);
    const [selectedProducts, setSelectedProducts] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState(null);
    const toast = useRef(null);
    const dt = useRef(null);

    const {
        data: allProducts,
        isLoading,
        isSuccess,
        isError,
        error,
        refetch
    } = useGetAllProductsQuery(_id);

    const { roles } = useUser()
    const [CreateProduct, { isError: isError1, error: error1 }] = useCreateProductMutation();
    const [UpdateProduct, { isError: isError2, error: error2 }] = useUpdateProductByIdMutation();
    const [DeleteProduct, { isError: isError3, error: error3 }] = useDeleteProductByIdMutation();

    useEffect(() => {
        if (isSuccess && allProducts) {
            setProducts(allProducts);
        }
    }, [allProducts, isSuccess]);

    useEffect(() => {
        refetch()
        if (roles !== 'admin') {
            if (isError1) toast.current.show({ severity: 'error', summary: 'Error', detail: error1?.data?.message || 'Failed to create product', life: 3000 });
            if (isError2) toast.current.show({ severity: 'error', summary: 'Error', detail: error2?.data?.message || 'Failed to update product', life: 3000 });
            if (isError3) toast.current.show({ severity: 'error', summary: 'Error', detail: error3?.data?.message || 'Failed to delete product', life: 3000 });
        }
    }, [isError1, isError2, isError3, error1, error2, error3, refetch, roles]);


    if (isLoading) {
        return <div>טוען מוצרים...</div>;
    }
    if (isError) {
        return <div>שגיאה בטעינת מוצרים: {error?.data?.message || error?.error}</div>;
    }


    const formatCurrency = (value) => {
        if (typeof value === 'number' && !isNaN(value)) {
            return value.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' });
        }
        return '₪0.00';
    };

    const openNew = () => {
        setProduct(emptyProduct);
        setSubmitted(false);
        setProductDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setProductDialog(false);
    };

    const hideDeleteProductDialog = () => {
        setDeleteProductDialog(false);
    };

    const hideDeleteProductsDialog = () => {
        setDeleteProductsDialog(false);
    };


    const saveProduct = () => {
        setSubmitted(true);

        if (product.name.trim()) {
            let _products = [...products];
            let _product = { ...product };

            if (product._id) {
                const index = findIndexById(product._id);
                _products[index] = _product;
                UpdateProduct({ ..._product }).unwrap();
                toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
                setProducts(_products);
                refetch()
            } else {
                const newProduct = CreateProduct(_product).unwrap();
                _products.push(newProduct);
                toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
                setProducts(_products);
            }

            setProductDialog(false);
            setProduct(emptyProduct);
        }
    };

    const editProduct = (product) => {
        setProduct({ ...product });
        setProductDialog(true);
    };

    const confirmDeleteProduct = (product) => {
        setProduct(product);
        setDeleteProductDialog(true);
    };

    const deleteProduct = () => {
        DeleteProduct(product._id).unwrap();
        let _products = products.filter((val) => val._id !== product._id);
        setProducts(_products);
        setDeleteProductDialog(false);
        setProduct(emptyProduct);
        toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
    };

    const findIndexById = (_id) => {
        let index = -1;

        for (let i = 0; i < products.length; i++) {
            if (products[i]._id === _id) {
                index = i;
                break;
            }
        }
        return index;
    };

    const exportCSV = () => {
        dt.current.exportCSV();
    };

    const confirmDeleteSelected = () => {
        setDeleteProductsDialog(true);
    };

    const deleteSelectedProducts = () => {
        if (selectedProducts && selectedProducts.length > 0) {
            for (const productToDelete of selectedProducts) {
                DeleteProduct(productToDelete._id).unwrap();
            }

            let _products = products.filter((val) => !selectedProducts.includes(val));
            setProducts(_products);
            setDeleteProductsDialog(false);
            setSelectedProducts(null);
            toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
        }
    };

    const onCategoryChange = (e) => {
        let _product = { ...product };

        _product['type'] = e.value;
        setProduct(_product);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const onInputNumberChange = (e, name) => {
        const val = e.value || 0;
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const leftToolbarTemplate = () => {
        return (<>
            {roles === 'admin' &&
                <div className="flex flex-wrap gap-2">
                    <Button label="New" icon="pi pi-plus" severity="success" onClick={openNew} />
                    <Button label="Delete" icon="pi pi-trash" severity="danger" onClick={confirmDeleteSelected} disabled={!selectedProducts || !selectedProducts.length} />
                </div>
            }</>);
    };

    const rightToolbarTemplate = () => {
        return <Button label="Export" icon="pi pi-upload" className="p-button-help" onClick={exportCSV} />;
    };

    const imageBodyTemplate = (rowData) => {
        return <img src={rowData.picture ? `http://localhost:2222/${rowData.picture}` : 'http://localhost:2222/logo'} alt={rowData.picture} className="shadow-2 border-round" style={{ width: '64px' }} />;
    };


    const priceBodyTemplate = (rowData) => {
        return formatCurrency(rowData.price);
    };


    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editProduct(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteProduct(rowData)} />
            </React.Fragment>
        );
    };

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <IconField iconPosition="left">
                <InputIcon className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Search..." />
            </IconField>
            <h4 className="m-0 text-3xl">ניהול מוצרים</h4>

        </div>
    );
    const productDialogFooter = (
        <React.Fragment>
            <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
            <Button label="Save" icon="pi pi-check" onClick={saveProduct} />
        </React.Fragment>
    );
    const deleteProductDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteProduct} />
        </React.Fragment>
    );
    const deleteProductsDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductsDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteSelectedProducts} />
        </React.Fragment>
    );

    return (<>
        {roles === 'admin' && <>
            <div>
                <Toast ref={toast} />
                <div className="card">
                    <Toolbar className="mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>

                    <DataTable className='text-2xl' ref={dt} value={products} selection={selectedProducts} onSelectionChange={(e) => setSelectedProducts(e.value)}
                        dataKey="_id"
                        paginator rows={10} rowsPerPageOptions={[5, 10, 25]}
                        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products" globalFilter={globalFilter} header={header}>
                        <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                        <Column field="countryOfOrigin" header="ארץ ייצור" sortable style={{ minWidth: '12rem' }}></Column>
                        <Column field="type" header="קטגוריה" sortable style={{ minWidth: '10rem' }}></Column>
                        <Column field="price" header="מחיר" body={priceBodyTemplate} sortable style={{ minWidth: '8rem' }}></Column>
                        <Column field="picture" header="תמונה" body={imageBodyTemplate}></Column>
                        <Column field="name" header="שם מוצר" sortable style={{ minWidth: '16rem' }}></Column>
                        <Column selectionMode="multiple" exportable={false}></Column>
                    </DataTable>
                </div>

                <Dialog visible={productDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Product Details" modal className="p-fluid" footer={productDialogFooter} onHide={hideDialog}>
                    {product.picture && <img src={product.picture ? `http://localhost:2222/${product.picture}` : 'http://localhost:2222/logo'} alt={product.picture || "Product Image"} className="product-image block m-auto pb-3" />}
                    <div className="field">
                        <label htmlFor="picture" className="font-bold">
                            Image Path
                        </label>
                        <InputText id="picture" value={product.picture} onChange={(e) => onInputChange(e, 'picture')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.picture })} />
                        {submitted && !product.picture && <small className="p-error">Picture is required.</small>}
                    </div>
                    <div className="field">
                        <label htmlFor="name" className="font-bold">
                            Name
                        </label>
                        <InputText id="name" value={product.name} onChange={(e) => onInputChange(e, 'name')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.name })} />
                        {submitted && !product.name && <small className="p-error">Name is required.</small>}
                    </div>
                    <div className="field">
                        <label htmlFor="description" className="font-bold">
                            Description
                        </label>
                        <InputTextarea id="description" value={product.description} onChange={(e) => onInputChange(e, 'description')} required rows={3} cols={20} />
                    </div>
                    <div className="field">
                        <label htmlFor="countryOfOrigin" className="font-bold">
                            country Of Origin
                        </label>
                        <InputTextarea id="countryOfOrigin" value={product.countryOfOrigin} onChange={(e) => onInputChange(e, 'countryOfOrigin')} required rows={3} cols={20} />
                    </div>
                    <div className="field">
                        <label htmlFor="color" className="font-bold">
                            color
                        </label>
                        <InputTextarea id="color" value={product.color} onChange={(e) => onInputChange(e, 'color')} required rows={3} cols={20} />
                    </div>
                    <div className="field">
                        <label className="mb-3 font-bold">type</label>
                        <div className="formgrid grid">
                            <div className="field-radiobutton col-6">
                                <RadioButton inputId="type1" name="type" value="שולחן ואירוח" onChange={onCategoryChange} checked={product.type === 'שולחן ואירוח'} />
                                <label htmlFor="type1">שולחן ואירוח</label>
                            </div>
                            <div className="field-radiobutton col-6">
                                <RadioButton inputId="type2" name="type" value="מטבח" onChange={onCategoryChange} checked={product.type === 'מטבח'} />
                                <label htmlFor="type2">מטבח</label>
                            </div>
                            <div className="field-radiobutton col-6">
                                <RadioButton inputId="type3" name="type" value="סלון ואווירה" onChange={onCategoryChange} checked={product.type === 'סלון ואווירה'} />
                                <label htmlFor="type3">סלון ואווירה</label>
                            </div>
                            <div className="field-radiobutton col-6">
                                <RadioButton inputId="type4" name="type" value="חדר רחצה" onChange={onCategoryChange} checked={product.type === 'חדר רחצה'} />
                                <label htmlFor="type4">חדר רחצה</label>
                            </div>
                        </div>
                    </div>

                    <div className="formgrid grid">
                        <div className="field col">
                            <label htmlFor="price" className="font-bold">Price</label>
                            <InputNumber id="price" value={product.price} onValueChange={(e) => onInputNumberChange(e, 'price')} mode="currency" currency="ILS" locale="he-IL" />

                        </div>
                        <div className="field col">
                            <label htmlFor="amount" className="font-bold">Quantity</label>
                            <InputNumber id="amount" value={product.amount} onChange={(e) => onInputNumberChange(e, 'amount')} />
                        </div>
                    </div>
                </Dialog>

                <Dialog visible={deleteProductDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductDialogFooter} onHide={hideDeleteProductDialog}>
                    <div className="confirmation-content">
                        <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                        {product && (
                            <span>
                                Are you sure you want to delete <b>{product.name}</b>?
                            </span>
                        )}
                    </div>
                </Dialog>

                <Dialog visible={deleteProductsDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductsDialogFooter} onHide={hideDeleteProductsDialog}>
                    <div className="confirmation-content">
                        <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                        {product && <span>Are you sure you want to delete the selected products?</span>}
                    </div>
                </Dialog>
            </div>
        </>
        }
    </>);
}

export default AdminCrud;