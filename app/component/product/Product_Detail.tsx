"use client"
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

import { Product } from "@/app/redux/ProductSlice";
import { RootState } from "../../redux/store";

import { GetSingleProduct, Delete } from "../../api/api";
import ProductPage from "./Product_Page";
import AddOrUpdate from "../dialog";


export default function ProductDetail() {

    const router = useRouter();
    const prodid = useParams<{ id: string }>();
    const id = prodid.id;
 

    const [product, setProduct] = useState<Product | null>(null);
    const [open, setOpen] = useState<boolean>(false);
    const [update, setUpdate] = useState<boolean>(false);

    useEffect(() => {

        setProduct(null);
        GetProduct();
    }, [id])


    console.log(product);

    const GetProduct = async () => {
        const data = await GetSingleProduct(id);
        setProduct(data)

    }
    const handleDelete = async (id: string) => {
        const data = await Delete(id);
        router.push("/Product");
        console.log(data);
    }

    const handleUpdate = (id: string) => {
        setOpen(true)
        setUpdate(true)
    }

    console.log(product);

     const handlebackward = () => {
    router.push("/Product");

  }

    if (!product) return <h3
    >Loading..</h3>;
    return (
        <>
            <div className='background'>
      <Button variant="contained" color='primary' onClick={() => { handlebackward() }} sx={{ margin: "30px" }}>Back</Button>
      <div className="product-detail">
        <img src={product?.images?.[0]} alt={product?.title} style={{width:"50%",height:"50%"}} />
        <div className='subproductdetail'>
          <h1 style={{fontSize:"50px"}}>{product.title}</h1>
          <p>{product.description}</p>
          <h3>Price: {product.price}</h3>
          <h3>Rating: {product.rating}</h3>
          <h3>Category: {product.category}</h3>
          <h3>Discounting Percentage: {product.discountPercentage}</h3>
          <h3>WarrantyInformation: {product.warrantyInformation}</h3>
          <h3>AvailabilityStatus: {product.availabilityStatus}</h3>
          <div className='bt'>
            <Button color="secondary" size="medium" variant="contained" onClick={() => handleDelete(product.id)} >Delete</Button>
            <Button color="secondary" size="medium" variant="contained" onClick={() => handleUpdate(product.id)} >Update</Button>
          </div>
         </div>
        </div>
      </div>


             <AddOrUpdate
            
                            open={open}
                            update={update}
                            product={product}
                            onClose={()=>setOpen(false)}
                        />
        </>
    )
}

