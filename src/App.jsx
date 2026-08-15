import { useState } from 'react'
import Home from './components/home';
import Reason from './components/reason';
import Enquire from './components/enquire';
import Movenow from './components/movenow';
import Policy from './components/policy';
import Footer from './components/footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
            <Home/>
            <Reason/>
            <Enquire/>
            <Movenow/>
            <Policy/>
            <Footer/>
    </div>
  );
}

export default App;