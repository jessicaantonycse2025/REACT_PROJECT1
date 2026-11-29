
import {Link} from "react-router-dom";
function Header()
{
    return(
        <>
            <header>
                <ul>
                    <Link to="/home"><li>HOME</li></Link>
                    <Link to='/register'>REGISTER</Link>
                    <Link to="/products"><li>PRODUCTS</li></Link>
                    <Link to="/recipes"><li>RECIPES</li></Link>
                </ul>
            </header>
        </>
    )
}
export default Header;