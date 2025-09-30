import { LOGIN_SUCCESS, LOGOUT } from "./AuthTypes"


export const login = (username, password) => (dispatch) => {
   
    const demoUser = { username: "Nirali", password: "1234" }

    if (username === demoUser.username && password === demoUser.password) {
        const user = { username }
       
        localStorage.setItem("authUser", JSON.stringify(user))
        dispatch({ type: LOGIN_SUCCESS, payload: user })
    } else {
        alert("Invalid User")
    }
}

export const logout = () => (dispatch) => {
    localStorage.removeItem("authUser")
    dispatch({ type: LOGOUT })
}
