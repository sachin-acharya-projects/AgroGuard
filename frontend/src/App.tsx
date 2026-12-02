import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Layout from './components/Layout';
import Analysis from './pages/Analysis';
import History from './pages/History';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Treatments from './pages/Treatments';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='analysis' element={<Analysis />} />
          <Route path='treatments' element={<Treatments />} />
          <Route path='history' element={<History />} />
        </Route>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
