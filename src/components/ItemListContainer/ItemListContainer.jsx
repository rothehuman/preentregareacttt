import { useState, useEffect } from "react"
import { ItemList } from "../ItemList/ItemList";

export const ItemListContainer = () => {
const [products, setProducts] = useState([])

useEffect(()=>{
    fetch("https://68fc1d4496f6ff19b9f441ca.mockapi.io/api/productos/")
    
    /*  /data/products.json */
    .then((res)=>{
        if(!res.ok){
            throw new Error ("Hubo un problema buscando productos");
        }
        return res.json();
    })
    .then((data)=>{
        setProducts(data)
    })
    .catch((err)=>{
        console.log(err)
    });
}, [])

    return (
        <section>
            <h1>Bienvenida</h1>
            <ItemList list={products}/>
        </section>
    );
};