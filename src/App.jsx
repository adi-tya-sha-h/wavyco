import './App.css'
import Product from './Product.jsx'
import Navbar from './Navbar.jsx'
import Bottom from './Bottom.jsx'
const products=[
  {id:1,image:"/src/assets/pro1.png",name:"Hoodie",price: 1000},
  {id:2,image:"/src/assets/pro2.png",name:"Jacket",price: 2400},
  {id:3,image:"/src/assets/pro3.png",name:"Pant",price: 700},
  {id:4,image:"/src/assets/pro4.png",name:"Tank top",price: 500}
];
function App() {
  return (
    <>
      
      <div className="app">
        <Navbar/>
        {products.map((product)=>(
          <Product key={product.id} image={product.image} name={product.name} price={product.price}></Product>
        ))}
        <Bottom/>
      </div>
    </>
  );
}

export default App
