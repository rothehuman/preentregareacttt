import { Link } from "react-router-dom"
import { Item } from "../Item/Item"

export const ItemList = ({list}) => {
    return (
        <>
            {list && list.length > 0 ? ( 
                list.map((prod) => <Link to={`/detail/${prod.id}`} key={prod.id}>
                    <Item {...prod}/>
                </Link>)
            )
            
            : <p>Cargando productos...</p>}
        </>
    );
};