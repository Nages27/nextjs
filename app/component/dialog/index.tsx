import { Dialog, DialogActions, DialogContent, DialogTitle, TextField, Button } from "@mui/material";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useParams } from "next/navigation";

import { Product } from "@/app/redux/ProductSlice";
import { AddProduct,UpdateProduct } from "@/app/api/api";
import { AddData } from "@/app/redux/ProductSlice";
import {  AppDispatch } from "../../redux/store";
import { useEffect } from "react";
import { UpdateItem } from "@/app/redux/ProductSlice";

interface popup {
    open: boolean,
    update: boolean,
    product: Product | null,
    onClose: () => void;
}
export default function AddOrUpdate({ open, update, onClose, product }: popup) {

    const dispatch = useDispatch<AppDispatch>();
    const { register, handleSubmit, reset } = useForm<Partial<Product>>();
    const data=useParams<{id:string}>();
    const id = data.id;

    useEffect(() => {
        if (update && product) {
            reset(product)
        }
        else {
            reset({})
        }
    }, [open,update,product]);

    const onSubmit = (data: Partial<Product>) => {

        if (!update) {
            Adddata(data);
        }

        else {
          Update(data,id);
        }
    }
 
     const Update=async(data:Partial<Product>,id:string)=>{
        const response = await UpdateProduct(data,id);
        dispatch(UpdateItem(response));
        onClose();
     }

    const Adddata = async (data: Partial<Product>) => {
        const response = await AddProduct(data)
        dispatch(AddData(response));
        onClose();
    }

    const handleClose = () => {
        onClose();
    }
    return (
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle>
                {update ? "Update Product" : "Add ProductDetail"}
            </DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <TextField label="Title" {...register("title")} fullWidth margin="normal" />
                    <TextField label="Price" {...register("price")} fullWidth margin="normal" />
                    <TextField label="Rating" {...register("rating")} fullWidth margin="normal" />
                    <TextField label="Discount" {...register("discountPercentage")} fullWidth margin="normal" />
                    <TextField label="Category" {...register("category")} fullWidth margin="normal" />
                    <TextField label="Warranty" {...register("warrantyInformation")} fullWidth margin="normal" />
                    <TextField label="Availability" {...register("availabilityStatus")} fullWidth margin="normal" />
                    <TextField label="Image URL" {...register("images")} fullWidth margin="normal" />
                </DialogContent>

                <DialogActions>
                    <Button type="submit" variant="contained">
                        {update ? "Update" : "Add"}
                    </Button>
                </DialogActions>

            </form>
        </Dialog>
    )
}