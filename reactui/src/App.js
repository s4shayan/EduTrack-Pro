import logo from './logo.svg';
import './App.css';
import { Home } from './home';
import { Student } from './student';
import { BrowserRouter,Routes,Route,NavLink } from 'react-router-dom';
function App() {
  return (

    <BrowserRouter>
    <div className="App Container">
      <h3>
        REACT JS Webpage
      </h3>
      <nav className='navbar justify-content-center navbar-expand-sm bg-light navbar-dark'>
        <ul className='navbar-nav'>
          <li className='nav-item m-1'>
            <NavLink className='btn btn-light btn-outline-primary' to="/home">
              Home  
            </NavLink>
          </li>
          <li className='nav-item m-1'>
           <NavLink className='btn btn-light btn-outline-primary' to="/Student">
              student
           </NavLink>
          </li>
        </ul>
      </nav>
      <Routes> 
        <Route path="/home" element={<Home/>}/> 
        <Route path="/student" element={<Student/>}/>
      </Routes>
    </div>

    </BrowserRouter>
  );
}

export default App;
