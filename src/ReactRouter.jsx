
// import List from './List';
// import Listkey from './Listkey';
// import Employeelist from './Employeelist';
// import ProductList from './ProductList';
// // // import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import ToDoList from './ToDoList';
import Landing from './Landing';
import Navbar from './Navbar';
// import Home1 from './Home1';
// import About1 from './About1';
// import Contactus from './Contactus';
// import Register1 from './Register1';
// import Loginnow from './Loginnow';
import Service from './Service';
import ContainerPro from './ContainerPro';
import Footer from './Footer';



const App = () => {
  return (
    <div>
      {/* <ToDoList/> */}
      {/* <Navbar/> */}
      {/* <Landing/> */}
      {/* <Service/> */}

      {/* <BrowserRouter>

      <Link to='/home'>Home</Link> {" "}
       <Link to='/about'>About</Link>
        <Link to='/contactus'>Contact Us</Link>

      <Routes>
       <Route path='/home' element={<Home1/>}></Route>
       <Route path='/about' element={<About1/>}></Route>
       <Route path='/contactus' element={<Contactus/>}></Route>

      </Routes>
      </BrowserRouter> */}



      {/* <BrowserRouter>

    
<Routes>
  <Route path='/' element={<Register1/>}></Route>
  <Route path='/login now' element={<Loginnow/>}></Route>
</Routes>



      </BrowserRouter> */}

      <BrowserRouter>
       <Navbar/>
      <Routes>
       
         <Route path='/' element={ <Landing/>}></Route>
          <Route path='/service' element={ <Service/>}></Route>
          <Route path='/project' element={ <ContainerPro/>}></Route>

      </Routes>
      <Footer/>
      </BrowserRouter> 

    </div>
  )
}

export default App

