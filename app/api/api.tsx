import { Product } from "../redux/ProductSlice";

export async function GetAllProducts() {

      const data = await fetch('https://dummyjson.com/products');
      const response = await data.json();
      return response
}

export async function GetSingleProduct(id: string) {
      const data = await fetch(`https://dummyjson.com/products/${id}`);
      const response = await data.json();
      return response

}

export async function Delete(id: string) {
      const data = await fetch(`https://dummyjson.com/products/${id}`, {
            method: 'DELETE',
      })
      const response = await data.json();

      return response
}

export async function AddProduct(data: Partial<Product>) {

      const item = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
      })
      const response = await item.json();
      return response;
}

export async function UpdateProduct(data: Partial<Product>, id: string) {
      const item = await fetch(`https://dummyjson.com/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
      })

      const response = await item.json();
      return response;

}

export async function SearchProduct(searchquery:string){
      const data= await fetch(`https://dummyjson.com/products/search?q=${searchquery}`)
      const response=await data.json();
      return response
}