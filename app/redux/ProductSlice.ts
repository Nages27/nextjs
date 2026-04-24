import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Product {
    id: string;
    title: string;
    price: string;
    rating: string;
    description: string;
    category: string;
    warrantyInformation: string;
    availabilityStatus: string;
    discountPercentage: string;
    images: string[];
}

interface ProductState {
    ProductItems: Product[];
    lsdata: Product[];
    Updateddata: Product | null;
}

const initialState: ProductState = {
    ProductItems: [],
    lsdata: [],
    Updateddata: null,
}

const Item = createSlice({
    name: "Product",
    initialState,
    reducers: {

        getItem: (state, action: PayloadAction<Product[]>) => {
            state.ProductItems = action.payload;
            state.lsdata = JSON.parse(localStorage.getItem("ProductItem") || "[]");
        },

        AddData: (state, action: PayloadAction<Product>) => {
            const existing = JSON.parse(localStorage.getItem("ProductItem") || "[]");
            const newData = action.payload;
            const update = [...existing, newData];
            localStorage.setItem("ProductItem", JSON.stringify(update));
            const data = JSON.parse(localStorage.getItem("ProductItem") || "[]");
            state.lsdata = data;
        },

        UpdateItem: (state, action: PayloadAction<Product>) => {
            state.ProductItems = state.ProductItems.map(item =>
                item.id === action.payload.id ? action.payload : item
            );
             state.Updateddata = action.payload;
        },
    }
})

export const { getItem, AddData, UpdateItem } = Item.actions;
export default Item.reducer;