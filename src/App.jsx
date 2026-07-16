import React, { createContext } from 'react'
import Navbar from './components/Navbar.jsx'
import { Routes, Route } from "react-router-dom";
import Home from './pages/home.jsx';
import Contact from './pages/contact.jsx';
import Career from './pages/career.jsx';
import Child1 from './pages/child1.jsx';
import ContextChild2 from './components/contextchild2.jsx';
import ColorSwitcher from './pages/ColorSwitcher.jsx';
import Playground from './pages/Playground.jsx';
import TodoApp from './pages/TodoApp.jsx';
import Apifetching2 from './pages/Apifetching2.jsx';
import Counter from './components/Counter.jsx';

const Data1Context = createContext();
const Data2Context = createContext();

const App = () => {
  const name = "Aditya";
  const city = "Delhi";
  const age = 20;

  const info = "hello";
  const info2 = "hello2";

  return (

    <div>
      <Navbar />
      <Data1Context.Provider value={info}>
        <Data2Context.Provider value={info2}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career" element={<Career />} />
            <Route path="/child1" element={<Child1 name={name} city={city} age={age} />} />
            <Route path="/contextchild2" element={<ContextChild2 />} />
            <Route path="/color-switcher" element={<ColorSwitcher />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/todo" element={<TodoApp />} />
            <Route path="/api-fetching2" element={<Apifetching2 />} />
            <Route path="/register" element={<Counter />} />
          </Routes>
        </Data2Context.Provider>
      </Data1Context.Provider>
    </div>

  );
}

export default App;
export { Data1Context, Data2Context };