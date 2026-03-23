import { Link } from "react-router-dom";

const NavbarComponent = () => {
    return (
        <nav className="navbar navbar-expand-lg">
            <Link className="navbar-brand" to="/">Sokogarden</Link>
            <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarCollapse">
                <div className="navbar-nav">
                    <Link className="nav-link" to="/">Found Items</Link>
                    <Link className="nav-link" to="/getlost">Lost Items</Link>
                    <Link className="nav-link" to="/addfound">Add Found Item</Link>
                    <Link className="nav-link" to="/addlost">Add Lost Item</Link>

                </div>

                <div className="navbar-nav ms-auto">
                    <Link className="nav-link" to="/signup">Sign up</Link>
                    <Link className="nav-link" to="/signin">Sign in</Link>
                </div>
            </div>
        </nav>
    )
}

export default NavbarComponent;