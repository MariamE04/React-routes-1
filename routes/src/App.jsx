import './App.css'
import Header from './components/Header.jsx';
import { Outlet } from 'react-router';

function App() {

  return (
    <div>
      <Header/>
     <h1>Welcome to my React App</h1>
      <Outlet/>

    </div>
  )
}

export default App
