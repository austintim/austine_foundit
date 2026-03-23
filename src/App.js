import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import NavbarComponent from './components/NavbarComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import MakePaymentComponent from './components/MakePaymentComponent';
import GetLostComponent from './components/GetLostComponent';
import AddLostComponent from './components/AddLostComponent';
import AddFoundComponent from './components/AddFoundComponent';
import GetFoundComponent from './components/GetFoundComponent';


function App() {
  return (
    <BrowserRouter>
      <div className="container-fluid">
        <div className="App">
          <NavbarComponent />
          <header className="App-header">
            <h1>FoundIT!</h1>
          </header>

          <Routes>
            <Route>
              <Route path='/' element={<GetFoundComponent />} />
              <Route path='/getlost' element={<GetLostComponent />} />
              <Route path='/addfound' element={<AddFoundComponent />} />
              <Route path='/addlost' element={<AddLostComponent />} />
              <Route path='/signin' element={<SignInComponent />} />
              <Route path='/signup' element={<SignUpComponent />} />
              <Route path='/makepayment' element={<MakePaymentComponent />} />
            </Route>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
