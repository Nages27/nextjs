// "use client"
// import { useState, useEffect } from "react";
// import { useParams } from "next/navigation";
// import { Button } from "@mui/material";
// import { useRouter } from "next/navigation";
// import { useSelector } from "react-redux";

// import { Product } from "@/app/redux/ProductSlice";
// import { RootState } from "../../redux/store";

// import { GetSingleProduct, Delete } from "../../api/api";
// import ProductPage from "./Product_Page";
// import AddOrUpdate from "../dialog";
// import UpdateProduct from "./Updated";

// export default function ProductDetail() {

//     const router = useRouter();
//     const prodid = useParams<{ id: string }>();
//     const id = prodid.id;
 

//     const [product, setProduct] = useState<Product | null>(null);
//     const [open, setOpen] = useState<boolean>(false);
//     const [update, setUpdate] = useState<boolean>(false);

//     useEffect(() => {

//         setProduct(null);
//         GetProduct();
//     }, [id])


//     console.log(product);

//     const GetProduct = async () => {
//         const data = await GetSingleProduct(id);
//         setProduct(data)

//     }
//     const handleDelete = async (id: string) => {
//         const data = await Delete(id);
//         router.push("/Product");
//         console.log(data);
//     }

//     const handleUpdate = (id: string) => {
//         setOpen(true)
//         setUpdate(true)
//     }

//     console.log(product);


//     if (!product) return <h3
//     >Loading..</h3>;
//     return (
//         <>
//             <div>
//                 <div>
//                     <img src={product?.images?.[0]}></img>
//                     <h2>{product?.title}</h2>
//                     <p>{product?.description}</p>
//                     <h3>{product?.price}</h3>
//                     <h3>{product?.rating}</h3>
//                     <h3>{product?.category}</h3>
//                     <h3>{product?.discountPercentage}</h3>
//                     <h3>{product?.warrantyInformation}</h3>
//                     <h3>{product?.availabilityStatus}</h3>

//                 </div>
//                 <Button variant="contained" onClick={() => handleDelete(product.id)}>Delete</Button>
//                 <Button variant="contained" onClick={() => handleUpdate(product.id)}>Update</Button>
//             </div>

//              <AddOrUpdate
            
//                             open={open}
//                             update={update}
//                             product={product}
//                             onClose={()=>setOpen(false)}
//                         />
//         </>
//     )
// }

