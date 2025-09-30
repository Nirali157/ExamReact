
import { legacy_createStore as createStore, combineReducers, applyMiddleware } from "redux"
import { thunk } from "redux-thunk"
import recipeReducer from "./Reducer"
import authReducer from "./AuthReducer"

const rootReducer = combineReducers({
    recipes: recipeReducer,
    auth: authReducer
})

const store = createStore(rootReducer, applyMiddleware(thunk))

export default store
