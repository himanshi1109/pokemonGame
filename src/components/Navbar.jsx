import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-white/20 backdrop-blur-md border-b-4 border-white/40 py-4 px-8 flex items-center justify-between shadow-xl mb-4'>
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-red-600 rounded-full border-4 border-white shadow-inner flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <h1 className='text-white text-3xl font-black drop-shadow-md tracking-wider'>POKE<span className="text-yellow-300">GAME</span></h1>
            </div>
            <h1 className='bg-yellow-300 text-red-600 px-3 py-1 rounded-xl text-xl font-black border-2 border-red-600 shadow-[2px_2px_0px_0px_rgba(220,38,38,1)]'>v2.0</h1>
        </nav>
    )
}

export default Navbar
