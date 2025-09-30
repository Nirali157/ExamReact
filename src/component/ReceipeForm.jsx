import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addRecipe, updateRecipe } from "./redux/Action"
import { useNavigate, useParams } from "react-router-dom"
export default function ReceipeForm() {

    const dispatch = useDispatch()
    const nav = useNavigate()
    const { id } = useParams()
    const { items } = useSelector(s => s.recipes)

    const editing = Boolean(id)
    const existing = items.find(r => String(r.id) === String(id)) || {}

    const [title, setTitle] = useState("")
    const [ingredients, setIngredients] = useState("")
    const [instructions, setInstructions] = useState("")
    const [category, setCategory] = useState("")

    useEffect(() => {
        if (editing && existing) {
            setTitle(existing.title || "")
            setIngredients(existing.ingredients || "")
            setInstructions(existing.instructions || "")
            setCategory(existing.category || "")
        }
    }, [editing, existing])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim() || !ingredients.trim()) {

            return alert("Title and ingredients are required.")
        }

        const payload = {

            title: title.trim(),
            ingredients: ingredients.trim(),
            instructions: instructions.trim(),
            category: category.trim() || "Uncategorized",
            date: new Date().toISOString()
        }

        if (editing) {
            payload.id = existing.id
            dispatch(updateRecipe(payload))
        } else {
            dispatch(addRecipe(payload))
        }

        nav("/")
    }

    return (

        <div className="card p-3">
            <h4>{editing ? "Edit Recipe" : "Add Recipe"}</h4>
            <form onSubmit={handleSubmit}>
                <input className="form-control mb-2" placeholder="Enter Title" value={title} onChange={e => setTitle(e.target.value)} />
                <input className="form-control mb-2" placeholder="Enter Ingredients" value={ingredients} onChange={e => setIngredients(e.target.value)} />
                <textarea className="form-control mb-2" placeholder="Enter Instructions" value={instructions} onChange={e => setInstructions(e.target.value)} />
                <input className="form-control mb-2" placeholder="Enter Category(e.g., Veg, Italian)" value={category} onChange={e => setCategory(e.target.value)} />
                <div className="d-flex gap-2">
                    <button className="btn btn-primary">{editing ? "Update" : "Add"}</button>
                    <button type="button" className="btn btn-secondary" onClick={() => nav('/')}>Cancel</button>
                </div>
            </form>
        </div>
    )
}
