import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRecipes, deleteRecipe } from './redux/Action'
import { useNavigate } from 'react-router-dom'

export default function RecipeList() {
    const dispatch = useDispatch()
    const nav = useNavigate()
    const { items } = useSelector(state => state.recipes)

    const [sortBy, setSortBy] = useState("")
    const [filterBy, setFilterBy] = useState("")

    useEffect(() => {
        dispatch(fetchRecipes())
    }, [dispatch])

    let displayedItems = [...items]
    if (filterBy) {
        displayedItems = displayedItems.filter(r => r.category === filterBy)
    }
    if (sortBy === "name") {
        displayedItems.sort((a, b) => a.title.localeCompare(b.title))
    } else if (sortBy === "date") {
        displayedItems.sort((a, b) => new Date(b.date) - new Date(a.date))
    }

    const handleEdit = (id) => nav(`/edit/${id}`)
    const handleDelete = (id) => {
        if (window.confirm("Delete this recipe?")) {
            dispatch(deleteRecipe(id))
        }
    }

    return (
        <div className="container mt-3">
            <h2>Recipes</h2>

            <div className="d-flex gap-2 mb-3">
                <select className="form-select" value={filterBy} onChange={e => setFilterBy(e.target.value)}>
                    <option value="">All Categories</option>
                    <option value="Veg">Veg</option>
                    <option value="Italian">Italian</option>
                </select>

                <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                    <option value="">Sort By</option>
                    <option value="name">Name</option>
                    <option value="date">Date</option>
                </select>
            </div>

            <div className="row">
                {
                    displayedItems.map(r => (
                        <div key={r.id} className="col-md-4 mb-3">
                            <div className="card h-100">
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{r.title}</h5>
                                    <p className="card-text flex-grow-1"><b>Ingredients:</b> {r.ingredients}</p>
                                    <p className="text-muted small mb-2">{r.category || "Uncategorized"} • {new Date(r.date).toLocaleDateString()}</p>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(r.id)}>Edit</button>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(r.id)}>Delete</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}
