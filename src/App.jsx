import React from 'react'
import './App.css'
import { Outlet, useLocation } from 'react-router';
import Navbar from './content/Navbar';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import Fotter from './content/Footer';



const App = () => {
 const location = useLocation();
 const locate = ["/login","/register"];
                                    //location.pathname (a string) with locate (an array).
  return (
    <div style={{height:"1000px"}}>
      <ToastContainer />
      <Navbar />
      <Outlet />

      {/* { location.pathname !== locate  && <Fotter/> } */}

<div className='mt-3'>
 {!locate.includes(location.pathname) && <Fotter />}
</div>
     

      {/* <div className='mx-auto table-bordered text-center p-4'>
        <table class="table table-danger">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">First</th>
              <th scope="col">Last</th>
              <th scope="col">Handle</th>
              <th scope="col colSpan-2 text-center border border-black">Buttons</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>Mark</td>
              <td>Otto</td>
              <td>@mdo</td>
              <td><button type="button" class="btn btn-primary">ADD</button></td>
              <td><button type="button" class="btn btn-primary">Delete</button></td>
            </tr>
            <tr>
              <th scope="row">2</th>
              <td>Jacob</td>
              <td>Thornton</td>
              <td>@fat</td>
              <td><button type="button" class="btn btn-primary">ADD</button></td>
              <td><button type="button" class="btn btn-primary">Delete</button></td>
            </tr>
            <tr>
              <th scope="row">3</th>
              <td>John</td>
              <td>Doe</td>
              <td>@social</td>
              <td><button type="button" class="btn btn-primary">ADD</button></td>
              <td><button type="button" class="btn btn-primary">Delete</button></td>
            </tr>
          </tbody>
        </table>
      </div> */}



    </div>
  )
}

export default App;