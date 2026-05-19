import { useContext } from "react"
import PokeBall from "../assets/pokeball.png"
import PokeContext from "../context/PokeContext"

const ScoreBoard = () => {

    const { scoreData } = useContext(PokeContext)


    return (
        <div className='bg-white rounded-3xl p-4 sm:px-8 shadow-[0_8px_0_0_rgba(0,0,0,0.1)] mb-8 flex items-center justify-between border-4 border-yellow-400 transform hover:scale-[1.02] transition-transform'>
            <h1 className="text-3xl font-black text-gray-800 uppercase tracking-widest">Score: <span className="text-red-500">{scoreData.score}</span></h1>
            <ul className="flex items-center justify-between space-x-2 bg-gray-100 p-2 rounded-2xl border-2 border-gray-200">
                {
                    scoreData.life === 3 ? (
                        <>
                            <li>
                                <img className="h-10" src={PokeBall} alt="" />
                            </li>
                            <li>
                                <img className="h-10" src={PokeBall} alt="" />
                            </li>
                            <li>
                                <img className="h-10" src={PokeBall} alt="" />
                            </li>
                        </>
                    ) : scoreData.life === 2 ? (
                        <>
                            <li>
                                <img className="h-10" src={PokeBall} alt="" />
                            </li>
                            <li>
                                <img className="h-10" src={PokeBall} alt="" />
                            </li>

                        </>
                    ) :
                        scoreData.life === 1 ? (
                            <>
                                <li>
                                    <img className="h-10" src={PokeBall} alt="" />
                                </li>

                            </>
                        )
                            : (
                                <li>
                                    <h1 className="text-2xl text-red-500 font-bold">Game Over!</h1>
                                </li>

                            )
                }
            </ul>

        </div>
    )
}

export default ScoreBoard
