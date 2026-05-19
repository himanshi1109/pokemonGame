import { useWindowSize } from 'react-use'
import Confetti from 'react-confetti'
import { useEffect } from 'react'

const WinnerCard = () => {

    const { width, height } = useWindowSize()

    const reloadGame = () => {
        window.location.href = "/"
    }


    useEffect(() => {

        // setTimeout(() => {
        //     reloadGame()
        // }, 5000)

    }, [])


    return (
        <>
            <Confetti
                width={width}
                height={height}
            />
            <div className='bg-white p-8 border-4 border-green-400 rounded-3xl shadow-[0_12px_0_0_rgba(74,222,128,1)] flex flex-col items-center justify-center text-center transform hover:scale-105 transition-transform'>
                <img className="rounded-2xl border-4 border-gray-100 shadow-md" src="https://media.tenor.com/Q_vC16cDYPcAAAAj/test.gif" alt="Winner" />
                <h1 className='text-green-500 font-black text-5xl my-6 uppercase drop-shadow-md'>You Won!</h1>
                <button onClick={reloadGame} className='bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-black text-2xl py-4 px-8 rounded-2xl w-full cursor-pointer shadow-[0_6px_0_0_rgba(202,138,4,1)] hover:translate-y-1 hover:shadow-[0_4px_0_0_rgba(202,138,4,1)] active:translate-y-2 active:shadow-none transition-all uppercase tracking-wider border-2 border-yellow-600'>Play Again</button>
            </div>
        </>
    )
}

export default WinnerCard
