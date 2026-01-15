import { useState , useEffect} from 'react'
import './App.css';
import Search from './components/search';

const base_usl = 'https://api.themoviedb.org/3/';
const api_key = import.meta.env.VITE_TMDB_API_KEY;

const App = ()=> {
  useEffect(()=>{},[])
  const [searchTerm,setSearchTerm] = useState('')
  return <main>
    <div className='pattern'/>
<div className='wrapper'>
<header>
  <img src="./hero.png" alt="hero banner" />
  <h1>find <span className='text-gradient'>movies</span> that u like</h1>
  
</header>
<Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>

  </div>

  </main>
   
}

export default App
