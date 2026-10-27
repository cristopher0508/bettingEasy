import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React from 'react'
import { Signup } from './pages/Signup';
import { Signin } from './pages/Signin';
import { CreateProfile } from './pages/CreateProfile';
import { CreateBetting } from './pages/CreateBetting';
import { FormProvider } from './context/FormBettingContext';
import { Home } from './pages/Home';
function App(): React.JSX.Element {

  return (
    <BrowserRouter>
    <FormProvider>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/sign-up' element={<Signup />}/>
      <Route path='/sign-in' element={<Signin />}/>
      <Route path='/create-profile' element={<CreateProfile />}/>
      <Route path='/create-betting' element={<CreateBetting />}/>

    </Routes>
    </FormProvider>
    </BrowserRouter>
  
  )
}

export default App
