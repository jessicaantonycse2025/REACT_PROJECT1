
import './App.css'
import Recipes from './components/Recipes';
import Products from './components/Products';
import Home from './components/Home';
import Register from './components/Register';
import Header from './components/Header';
import{BrowserRouter,Routes,Route} from "react-router-dom";

function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/recipes' element={<Recipes/>}/>
      <Route path='/products' element={<Products/>}/>
      
    </Routes>
    </BrowserRouter>
      {/* <Recipes/>
      <Products/> */}
    </>
  )
}

export default App;
