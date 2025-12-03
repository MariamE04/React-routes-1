import './App.css'
import Header from './components/header/Header.jsx';
import { Outlet } from 'react-router';


// App fungerer som layout-komponent, dvs. det er "skallen" for hele appen 
function App() {

  return (
    <div>
      <Header/> {/* bliver vist på alle sider, fordi den ligger i toppen. */}
     <h1>This is a mulitifunctional app</h1>
      <Outlet/> {/*React Router placeholder: Hvis er på /books-> viser <Outlet /> BookList || /add-book, viser <Outlet /> AddBook */}
    </div>
  )
}

export default App

{/*Teori om Outlet:
Outlet bruges i nested routes (ruter inde i andre ruter).
Det tillader os at have et fælles layout uden at gentage Header, Footer osv. på alle sider. */}