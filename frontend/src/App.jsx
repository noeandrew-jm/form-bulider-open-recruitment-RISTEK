import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import FormList from './pages/FormList';
import FormDetail from './pages/FormDetail';
import CreateForm from './pages/CreateForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"              element={<FormList />} />
        <Route path="/login"         element={<Login />} />
        <Route path="/register"      element={<Register />} />
        <Route path="/forms/create"  element={<CreateForm />} />
        <Route path="/forms/:id"     element={<FormDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;