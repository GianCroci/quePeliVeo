export function EmptyState() {
    return (
        <div className='flex flex-col items-center justify-center min-h-[400px] text-center px-4'>
            <div className='mb-6'>
                <svg 
                    className='w-32 h-32 mx-auto text-gray-600 opacity-50' 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={1.5} 
                        d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" 
                    />
                </svg>
            </div>
            
            <h2 className='text-3xl md:text-4xl font-bold text-gray-300 mb-4'>
                ¿Qué película buscas hoy?
            </h2>
            
            <p className='text-gray-500 text-lg max-w-md mb-6'>
                Usa el buscador para encontrar tus películas favoritas y descubrir dónde verlas
            </p>
            
            <div className='flex flex-wrap gap-2 justify-center text-sm text-gray-600'>
                <span className='bg-gray-800 px-4 py-2 rounded-full border border-gray-700'>
                    🎬 Miles de películas
                </span>
                <span className='bg-gray-800 px-4 py-2 rounded-full border border-gray-700'>
                    📺 Todas las plataformas
                </span>
                <span className='bg-gray-800 px-4 py-2 rounded-full border border-gray-700'>
                    ⚡ Busqueda aleatoria
                </span>
            </div>
        </div>
    )
}