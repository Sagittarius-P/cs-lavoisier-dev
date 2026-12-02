import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./index.css";
import Home from "./views/Home.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;