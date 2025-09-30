import logo from './logo.svg';
import './App.css';
import { Routes, Route } from "react-router-dom";
import Navbar from './component/Navbar';
import RecipeList from './component/ReceipeList';
import ReceipeForm from './component/ReceipeForm';
import RecipeDetails from './component/ReceipeDetail';
import Login from './component/Login';
import PrivateRoute from './component/PrivateRoute';
function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><RecipeList /></PrivateRoute>} />
          <Route path="/add" element={<PrivateRoute><ReceipeForm /></PrivateRoute>} />
          <Route path="/edit/:id" element={<PrivateRoute><ReceipeForm /></PrivateRoute>} />
          <Route path="/recipe/:id" element={<PrivateRoute><RecipeDetails /></PrivateRoute>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
