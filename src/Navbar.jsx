import './Navbar.css'
function Navbar(){
    return (
        <nav className="navbar">
            <div className="nav-list">
                <span className="brand">Wavy Co.</span>
                <button>Category</button>
                <button>Wishlist</button>
                <button>Cart</button>
            </div>
        </nav>
    )
}

export default Navbar;