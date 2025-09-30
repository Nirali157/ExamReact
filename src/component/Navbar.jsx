
import { Link, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { logout } from "./redux/AuthAction"

export default function Navbar() {
    const { isAuthenticated, user } = useSelector(s => s.auth)
    const dispatch = useDispatch()
    const nav = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        nav("/login")
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">Recipe Book</Link>

                <div className="d-flex align-items-center">
                    {isAuthenticated && (
                        <>
                            <Link className="btn btn-light btn-sm me-2" to="/">Recipes</Link>
                            <Link className="btn btn-light btn-sm me-2" to="/add">Add Recipe</Link>
                        </>
                    )}
                    {!isAuthenticated ? (
                        <Link className="btn btn-outline-light btn-sm" to="/login">Login</Link>
                    ) : (
                        <>
                            <span className="text-light me-2">Hi, {user?.username}</span>
                            <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}
