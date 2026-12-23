import './App.css'

function Product({image,name,price}){
    return (
        <>
            <div className="product-card">
                <img src={image} alt={name}></img>
                <div className="details">
                    <span>{name}</span>
                    <span>{price}</span>
                </div>
            </div>
        </>
    );
}

export default Product;