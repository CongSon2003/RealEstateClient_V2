import "./App.css";
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { Home } from "./pages/public";
function App() {
  return (
    <main>
      <Outlet/>
    </main>
  );
}

export default App;
