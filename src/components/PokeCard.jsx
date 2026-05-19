import React, { useContext, useEffect } from 'react'
import PokeContext from '../context/PokeContext'
import { fetchPokemon } from '../context/PokeService'

const PokeCard = () => {

    const { pokemonData, dispatch, scoreData } = useContext(PokeContext)



    const getPokemon = async () => {
        const data = await fetchPokemon()
        // Set State
        dispatch({
            type: "FETCH_POKEMON",
            payload: data
        })
    }

    useEffect(() => {
        getPokemon()
    }, [scoreData])


    if (!pokemonData) {
        return (
            <div className="bg-white border-4 border-gray-200 shadow-[0_8px_0_0_rgba(0,0,0,0.1)] p-12 rounded-3xl flex items-center justify-center mb-6">
                <div className="rounded-full p-4 bg-yellow-200 animate-pulse border-4 border-yellow-400">
                    <img className="rounded-full h-32 w-32 object-cover" src="https://i.pinimg.com/originals/8a/4a/72/8a4a7213b43f4ec4f99db406be655f9e.gif" alt="Loading..." />
                </div>
            </div>
        )
    }


    return (
        <div className="bg-white border-4 border-gray-200 shadow-[0_8px_0_0_rgba(0,0,0,0.1)] p-8 rounded-3xl flex items-center justify-center relative overflow-hidden mb-6">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-red-50 opacity-50"></div>
            <div className="relative z-10 rounded-full p-8 bg-gradient-to-tr from-yellow-100 to-yellow-300 border-4 border-yellow-400 shadow-xl">
                <img className='h-48 sm:h-64 object-contain drop-shadow-2xl hover:scale-110 transition-transform cursor-pointer' src={pokemonData.pokemonImage} alt="Pokemon" />
            </div>
        </div>
    )
}

export default PokeCard
