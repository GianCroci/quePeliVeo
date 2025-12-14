import { useEffect, useState } from 'react'
import { genres } from '../mocks/genres'
import { EmptyState } from './EmptyState'
import { searchCategoryMovies } from '../services/categoryMovies'
import { Movies } from './Movies'

export function CategoryMovies() {

    const [categoria, setCategoria] = useState('')
    const [idCategoria, setIdCategoria] = useState<number|null>(null)
    const [movies, setMovies] = useState([])

    useEffect(()=>{
        if(idCategoria){
            searchCategoryMovies({idCategoria, setMovies})
        }
    },[idCategoria])

    function handleCategory(e) {
        const selectedGenre = genres.find(g => g.name === e.target.value)
        if(selectedGenre){
            setCategoria(selectedGenre.name)
            setIdCategoria(selectedGenre.id)
        }
        
    }


    return (
        <main className='flex flex-col items-center'>
            <div className='mb-8'>
                <label className='text-gray-400 text-sm uppercase tracking-wide mr-4' htmlFor="categorias"></label>
                <select onChange={handleCategory} value={categoria} className='bg-gray-800 text-white px-6 py-3 rounded-full border border-gray-700 focus:border-red-600 focus:outline-none mb-6' name="categorias" id="categorias">
                    <option value="">-- Elegir categoría --</option>
                    {genres.map(genre => (
                        <option key={genre.id} value={genre.name}>
                            {genre.name}
                        </option>
                    ))}
                </select>
                {categoria ? (
                    <div>
                        <h2 className='text-3xl font-bold text-gray-300 mb-6'>Las 20 mejores de {categoria}</h2>
                        {<Movies movies={movies}/>}
                    </div>
                    
                ): 
                (<EmptyState/>)}
            </div>
        </main>
    )
}