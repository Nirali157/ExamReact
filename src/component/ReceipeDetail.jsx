
import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteRecipe } from "./redux/Action"
import { useNavigate, useParams } from "react-router-dom"

export default function RecipeDetails() {
    const dispatch = useDispatch()
    const nav = useNavigate()
    const { id } = useParams()
    const { items } = useSelector(state => state.recipes)

    const recipe = items.find(r => String(r.id) === String(id))

    if (!recipe) return <p>Recipe not found</p>

    const handleDelete = () => {
        if (window.confirm("Delete this recipe?")) {
            dispatch(deleteRecipe(recipe.id))
            nav("/")
        }
    }

    const handleEdit = () => nav(`/edit/${recipe.id}`)

    return (
        <div className="card h-100 p-3">
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{recipe.title}</h5>
                <p className="card-text flex-grow-1"><b>Ingredients:</b> {recipe.ingredients}</p>
                <p className="card-text flex-grow-1"><b>Instructions:</b> {recipe.instructions}</p>
                <p className="text-muted small mb-2">{recipe.category || "Uncategorized"} • {new Date(recipe.date).toLocaleDateString()}</p>
                <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={handleEdit}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={handleDelete}>Delete</button>
                </div>
            </div>
        </div>
    )
}
