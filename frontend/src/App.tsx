import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Translator from './pages/Translator';

function App() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-brand-dark">
      {/* Background Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob z-0 pointer-events-none"></div>
      <div className="fixed top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-blue/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000 z-0 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-pink-500/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000 z-0 pointer-events-none"></div>

      <div className="z-10 flex flex-col flex-grow relative">
        <Navbar />
        <main className="flex-grow pt-24 pb-12">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/translator" element={<Translator />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
