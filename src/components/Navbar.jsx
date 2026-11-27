const Navbar = () =>
{
    return(
        <div>
        <nav>
            <div className="logo">
                <img src="/logo.png" alt="logo"/>
            </div>
            <ul>
                <li href="#">Home</li>
                <li href="#">Products</li>
                <li href="#">Categories</li>
                <li href="#">About</li>
               </ul>
               <div className="sreach">
                <img src="/search.svg" alt="logo"/>
                <img src="/shopping-cart-add" alt="logo"/>
                <img src="/heart.svg" alt="logo"/>
                <img src="/user.svg" alt="logo"/>

               </div>
        </nav>
        </div>
    )
}
export default Navbar;