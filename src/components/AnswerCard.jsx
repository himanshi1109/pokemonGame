import React, { useContext } from 'react'
import PokeContext from '../context/PokeContext'

const AnswerCard = () => {

    const { pokemonData, dispatch } = useContext(PokeContext)

    const submitAnswer = (e) => {

        if (pokemonData.pokemonName === e.target.value) {

            // Increase Score
            dispatch({
                type: "INCREASE_SCORE",
            })

        } else {
            // Decrease Life
            dispatch({
                type: "DECREASE_LIFE",
            })

        }


    }


    return (
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_0_0_rgba(0,0,0,0.1)] border-4 border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-4">
            {
                pokemonData?.pokemonNames.map((pokemon, index) => {
                    return (
                        <button 
                            onClick={(e) => submitAnswer(e)} 
                            key={index} 
                            value={pokemon} 
                            className='bg-red-500 hover:bg-red-400 cursor-pointer text-lg sm:text-xl font-black active:bg-green-500 active:translate-y-2 text-white py-4 px-2 rounded-2xl shadow-[0_6px_0_0_rgba(153,27,27,1)] hover:shadow-[0_4px_0_0_rgba(153,27,27,1)] hover:translate-y-1 transition-all uppercase tracking-wide border-2 border-red-700'
                        >
                            {pokemon}
                        </button>
                    )
                })
            }
        </div>
    )
}

export default AnswerCard
