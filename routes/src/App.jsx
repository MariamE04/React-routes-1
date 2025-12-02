import './App.css'
import Header from './components/header/Header.jsx';
import { Outlet } from 'react-router';

function App() {

  return (
    <div>
      <Header/>
     <h1>This is a mulitifunctional app</h1>
      <Outlet/>

    </div>
  )
}

export default App
