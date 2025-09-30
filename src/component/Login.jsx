import React, { useState } from "react"
import { useDispatch } from "react-redux"
import { login } from "./redux/AuthAction"
import { useNavigate } from "react-router-dom"

export default function Login() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const dispatch = useDispatch()
    const nav = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        await dispatch(login(username, password))

        nav("/")
    }

    return (
        <div className="container mt-5" style={{ maxWidth: 420 }}>
            <h3>Login</h3>
            <form onSubmit={handleSubmit}>
                <div className="mb-2">
                    <input className="form-control" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
                </div>
                <div className="mb-3">
                    <input className="form-control" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
                </div>
                <button className="btn btn-success">Login</button>
            </form>

        </div>
    )
}
