import { serverURL } from '../services/FetchNodeServices';
import { Paper } from "@mui/material";
import { useDispatch } from 'react-redux';
import { addProduct } from '../store/Slicer';
import { postData } from '../services/FetchNodeServices';
import { useState } from 'react';

export default function ShowProductList({ productListSearch }) {


    const [productData, setProductData] = useState('')
    const [message, setMessage] = useState('')
    
        const dispatch = useDispatch()
            const searchByProductId = async (productid) => {
                var response = await postData('product/display_product_by_id', { productid: productid })
                if (response.status) {
                    var product = response.data
                    setProductData(product)
                    product['qty'] = 1
                    dispatch(addProduct([product.productid, product]))
                    setMessage('')
                }
                else {
                    setMessage(response.message)
                }
            }
            function handleEnter(productid) 
                 {
                    searchByProductId(productid)
                }
    

    const card = (item) => {
        return (<Paper onClick={() => handleEnter(item.productid)} key={item._id || item.id || item.productid} elevation={5} style={{ width: 110, height: 'auto', display: 'flex', padding: 8, margin: 8, flexDirection: 'column',cursor:'pointer' }} >
                <div style={{ alignSelf: 'center' }}>
                    <img src={`${serverURL}images/${item.picture}`} style={{ width: 80, height: 70 }} alt={item.title} />
                </div>
            
                <div style={{ marginTop: 12, fontSize: 15, fontWeight: 'bold' }}>
                    {item.title}
                </div>
            
                <div style={{ marginTop: 12 }}>
                    {Number(item.offerprice) > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontWeight: 'bold', fontSize: 16,fontweigth:'bold' }}>
                                ₹{item.offerprice}
                            </span>
                            
                            <span style={{ color: 'grey', fontSize: 12, marginTop: 2 }}>
                                <s>₹{item.price}</s>
                            </span>
                        </div>
                    ) : (
                        <span style={{ fontWeight: 'bold', fontSize: 14 }}>
                            ₹{item.price}
                        </span>
                    )}
                </div>
            </Paper>
        );
    };

    const showProduct = () => {
        return (
            <div style={{ display: 'flex',flexWrap:'wrap'}}>
                {productListSearch.map((item) => card(item))}
            </div>
        );
    };

    return (
        <div>
            {showProduct()}
        </div>
    );
}