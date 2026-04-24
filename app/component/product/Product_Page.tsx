"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuid } from "uuid";
import { Button, Pagination, TextField } from "@mui/material";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";

import { Product } from "../../redux/ProductSlice";
import { RootState, AppDispatch } from "../../redux/store";
import { GetAllProducts, SearchProduct } from "../../api/api";
import { getItem } from "../../redux/ProductSlice";

import "./Product.css";
import AddOrUpdate from "../dialog";

export default function ProductPage() {
    const dispatch = useDispatch<AppDispatch>();

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [update, setUpdate] = useState<boolean>(false);

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [filteredData, setFilteredData] = useState<Product[]>([]);


    const productperpage = 10;

    const data = useSelector((state: RootState) => state.Item.ProductItems);
    const ls: Product[] = useSelector((state: RootState) => state.Item.lsdata);

    // ✅ safe localStorage data
    const localstoragedata: Product[] = ls.map((item: Product) => ({
        ...item,
        customid: item.id ?? uuid()
    }));

    // merge api + local (avoid duplicates)
    const allProduct: Product[] = [
        ...data,
        ...localstoragedata.filter(
            (local) => !data.some((item) => item.id === local.id)
        )
    ];

    const { register, control } = useForm();

    const searchquery = useWatch({
        control,
        name: "search",
        defaultValue: ""
    });

    // reset page on search
    useEffect(() => {
        setCurrentPage(1);
    }, [searchquery]);

    // 🔍 SEARCH LOGIC
    useEffect(() => {
        if (!searchquery || searchquery.trim() === "") {
            setFilteredData([]);
            return;
        }
        Search(searchquery);
    }, [searchquery]);

    const Search = async (query: string) => {
        const response = await SearchProduct(query);
        const apiProducts: Product[] = response?.products || [];
        const localFiltered = localstoragedata.filter((item) => {
            if (!item?.title) return false;

            return item.title
                .toLowerCase()
                .includes(query.toLowerCase());
        });

        setFilteredData([...apiProducts, ...localFiltered]);
    };
    const baseData =
        searchquery && searchquery.trim() !== ""
            ? filteredData
            : allProduct;

    const display: Product[] = baseData.slice(
        (currentPage - 1) * productperpage,
        currentPage * productperpage
    );

    const totalpage =
        searchquery && searchquery.trim() !== ""
            ? Math.ceil(filteredData.length / productperpage)
            : Math.ceil(allProduct.length / productperpage);

    useEffect(() => {
        fetchdata();
    }, []);

    const fetchdata = async () => {
        const items = await GetAllProducts();

        const idgenerator = items.products.map((item: Product) => ({
            ...item,
            customid: item.id ?? uuid()
        }));

        dispatch(getItem(idgenerator));
    };

    const handleAddProduct = () => {
        setIsOpen(true);
        setUpdate(false);
    };

    const handlepageChange = (event: React.ChangeEvent<unknown>, value: number) => {
        setCurrentPage(value);
    };

    return (
        <>
        <div className='productpage'>
            <div className='header'>
                <Button variant='contained' color='secondary' sx={{ height: "50px", width: "100px", marginTop: "10px", borderRadius: "20px", fontWeight: "bolder" }} onClick={handleAddProduct}>
                    ADD
                </Button>
                <h2 className='title'>PRODUCTS</h2>

                <TextField label="search" {...register("search")} sx={{ backgroundColor: " rgb(231, 227, 216);", height: "55px", marginTop: "10px", border: "2px solid black", borderRadius: "10px", fontStyle: "italic" }} />
            </div>

               
                <div className="gridContainer">
                    {display.map((item: Product) => (
                        <div key={item.id}>
                            <Link href={`/ProductDetail/${item.id}`}>
                                <div className="product">
                                    <img src={item.images?.[0]} />
                                    <h2>Name: {item.title}</h2>
                                    <p>Price: {item.price}</p>
                                    <p>Rating: {item.rating}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
            </div>
           <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" ,position:"sticky",bottom:"0px"}}>
            <Pagination
                count={totalpage}
                page={currentPage}
                onChange={handlepageChange}
            />
            </div>
        </div >

            <AddOrUpdate
                open={isOpen}
                update={update}
                product={null}
                onClose={() => setIsOpen(false)}
            />
        </>
    );
}