import { Link, useNavigate } from "react-router-dom";

function Header() {

    const navigate = useNavigate();

    const user =
        JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/login");
    };

    return (

        <nav className="navbar navbar-dark bg-dark px-3">

            <Link
                to="/"
                className="navbar-brand"
            >
                🎬 Movie App
            </Link>

      <div>

    {!user ? (

        <>
            <Link
                to="/login"
                className="btn btn-primary me-2"
            >
                Login
            </Link>

            <Link
                to="/register"
                className="btn btn-success"
            >
                Register
            </Link>
        </>

    ) : (

        <>
            <Link
                to="/profile"
                className="btn btn-warning me-2"
            >
                Profile
            </Link>

            <span className="text-white me-3">
                Welcome {user.username}
            </span>

            <button
                className="btn btn-danger"
                onClick={logout}
            >
                Logout
            </button>
        </>

    )}

</div>

        </nav>

    );
}

export default Header;