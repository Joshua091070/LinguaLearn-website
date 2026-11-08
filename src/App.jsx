import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Quiz from './pages/Quiz'
import Auth from './pages/Auth'
import './App.css'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/quiz" element={<Quiz />}/>
        <Route path="/auth" element={<Auth />}/>
      </Routes>
    </div>

    // <div className='min-h-screen bg-blue-500 flex items-center justify-center'>ytailwind working?</div>
  )
}

export default App
