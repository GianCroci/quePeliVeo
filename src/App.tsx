import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import { Header } from './components/Header';
import { Movies } from './components/Movies';
import { searchMovies } from "./services/searchMovies"
import { Footer } from './components/Footer';
import { PopularMovies } from './components/popularMovies';
import { EmptyState } from './components/EmptyState';
import { CategoryMovies } from './components/CategoryMovies';
import { RandomMovie } from './components/RandomMovie';


function App() {
  const [movies, setMovies] = useState<any>(null);
  const [query, setQuery] = useState('')
  const [refreshKey, setRefreshKey] = useState(0);



  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    searchMovies({query, setMovies});
  }

  const handleChange = (e) => {
    setQuery(e.target.value)
  }

  const handleClean = () => {
    setMovies(null)
    setQuery('')
  }

  return (
    <BrowserRouter>
      <div className='flex flex-col justify-center items-center min-h-screen bg-linear-to-b from-black via-gray-900 to-black p-2'>
        <Header handleSubmit={handleSubmit} handleChange={handleChange} handleClean={handleClean} setRefreshKey={setRefreshKey}/>
        <Routes>
            <Route path="/" element={movies ? <Movies movies={movies}/> : <EmptyState/>} />
            <Route path="/popular" element={<PopularMovies/>} />
            <Route path="/category" element={<CategoryMovies/>} />
            <Route path="/aleatoria" element={<RandomMovie refreshKey={refreshKey}/>} />
          </Routes>
        <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App