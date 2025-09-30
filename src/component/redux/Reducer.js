import {
    FETCH_RECIPES_SUCCESS,
    ADD_RECIPE_SUCCESS,
    UPDATE_RECIPE_SUCCESS,
    DELETE_RECIPE_SUCCESS
} from "./Types"

const initialState = {
    items: [],
    loading: false,
    error: null
}

const recipeReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_RECIPES_SUCCESS:
            return { ...state, items: action.payload }
        case ADD_RECIPE_SUCCESS:
            return { ...state, items: [...state.items, action.payload] }
        case UPDATE_RECIPE_SUCCESS:
            return { ...state, items: state.items.map(r => r.id === action.payload.id ? action.payload : r) }
        case DELETE_RECIPE_SUCCESS:
            return { ...state, items: state.items.filter(r => r.id !== action.payload) }
        default:
            return state
    }
}

export default recipeReducer
