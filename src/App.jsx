import { BrowserRouter, Routes, Route } from 'react-router-dom';
import "./index.css";
import Home from "./views/Home/Home.jsx";
import Not_Found from "./views/Not_Found/Not_Found.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='*' element={<Not_Found></Not_Found>}></Route>
        <Route path='/' element={<Home></Home>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;