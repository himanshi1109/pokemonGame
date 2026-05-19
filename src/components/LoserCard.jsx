import React from 'react'

const LoserCard = () => {
    const reloadGame = () => {
        window.location.href = "/"
    }


    return (
        <div className='bg-white p-8 border-4 border-red-500 rounded-3xl shadow-[0_12px_0_0_rgba(239,68,68,1)] flex flex-col items-center justify-center text-center'>
            <img className='h-52 rounded-2xl border-4 border-gray-100 shadow-md' src="https://media.tenor.com/qVyPGfLoA54AAAAC/pikachu-sad.gif" alt="Loser" />
            <h1 className='text-red-500 font-black text-4xl sm:text-5xl my-6 uppercase drop-shadow-md'>You Lose!</h1>
            <button onClick={reloadGame} className='bg-gray-800 hover:bg-gray-700 text-white font-black text-2xl py-4 px-8 rounded-2xl w-full cursor-pointer shadow-[0_6px_0_0_rgba(31,41,55,1)] hover:translate-y-1 hover:shadow-[0_4px_0_0_rgba(31,41,55,1)] active:translate-y-2 active:shadow-none transition-all uppercase tracking-wider border-2 border-black'>Try Again</button>
        </div>
    )
}

export default LoserCard
