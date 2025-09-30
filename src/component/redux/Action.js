import axios from "axios"
import {
    FETCH_RECIPES_SUCCESS,
    ADD_RECIPE_SUCCESS,
    UPDATE_RECIPE_SUCCESS,
    DELETE_RECIPE_SUCCESS
} from "./Types"

const API = "http://localhost:3000/recipes"

export const fetchRecipes = () => async (dispatch) => {
    try {
        const res = await axios.get(API)
        dispatch({ type: FETCH_RECIPES_SUCCESS, payload: res.data })
    } catch (err) {
        console.error(err)
    }
}

export const addRecipe = (recipe) => async (dispatch) => {
    try {
        const payload = { ...recipe, date: new Date().toISOString() }
        const res = await axios.post(API, payload)
        dispatch({ type: ADD_RECIPE_SUCCESS, payload: res.data })
    } catch (err) {
        console.error(err)
    }
}

export const updateRecipe = (recipe) => async (dispatch) => {
    try {
        const res = await axios.put(`${API}/${recipe.id}`, recipe)
        dispatch({ type: UPDATE_RECIPE_SUCCESS, payload: res.data })
    } catch (err) {
        console.error(err)
    }
}

export const deleteRecipe = (id) => async (dispatch) => {
    try {
        await axios.delete(`${API}/${id}`)
        dispatch({ type: DELETE_RECIPE_SUCCESS, payload: id })
    } catch (err) {
        console.error(err)
    }
}
