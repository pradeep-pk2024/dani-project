import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { getData,postData } from '../services/FetchNodeServices';
import { useEffect, useState } from 'react';
import ShowProductList from './ShowProductList';



export default function ProductSearch() {
    const [productList, setProductList] = useState([])
    
    const [productListSearch,setProductListSearch]=useState([])
    
    const fetchAllproduct = async () => {
        var response = await getData('searchproduct/search_by_product')
        setProductList(response.data)
    }
    useEffect(function () {
        fetchAllproduct()
    }, [])

    const searchText =async(e,value) => {
       // setValue(value.title)
       var response=await postData('searchproduct/searching_product',{pattern:value.title})
    setProductListSearch(response.data)
    }


    return (<div style={{ display: 'flex', flexDirection: 'column' }}>
        <Autocomplete
            onChange={searchText}
            disablePortal
            options={productList}
            sx={{ width: 300 }}
            getOptionLabel={(option) => option.title || ""}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            renderOption={(props, option) => (
                <li {...props} key={option.id}>
                    {option.title}
                </li>
            )}
            renderInput={(params) => <TextField {...params} label="Search " />}
        />
        <div>
            <ShowProductList productListSearch={productListSearch} />
        </div>
    </div>)
}