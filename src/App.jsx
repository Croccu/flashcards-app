import { useState } from 'react'
import 'katex/dist/katex.min.css'
import cards from './cards'
import Flashcard from './components/Flashcard'

export default function App() {
  const [index, setIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const nextCard = () => {
    if (index + 1 < cards.length) {
      setIndex(index + 1)
      setShowAnswer(false)
    } else {
      setFinished(true)
    }
  }

  const reveal = () => setShowAnswer(!showAnswer)

  const markCorrect = () => {
    setScore(score + 1)
    nextCard()
  }

  const reset = () => {
    setIndex(0)
    setShowAnswer(false)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const percent = Math.round((score / cards.length) * 100)
    return (
      <div className="container end">
        <h1>🎉 Tubli töö!</h1>
        <p>
          Sa lõpetasid kõik {cards.length} kaarti.<br />
          Õigeid vastuseid: <b>{score}</b> / {cards.length} ({percent}%)
        </p>
        <button className="reset" onClick={reset}>Alusta uuesti 🔁</button>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Informaatika Flashcards</h1>

      <div className="selector">
        {cards.map((_, i) => (
          <button
            key={i}
            className={i === index ? 'active num' : 'num'}
            onClick={() => {
              setIndex(i)
              setShowAnswer(false)
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <p className="counter">
        Kaart {index + 1}/{cards.length} | Punktid: {score}
      </p>

      <Flashcard
        question={cards[index].q}
        answer={cards[index].a}
        showAnswer={showAnswer}
      />

      <div className="buttons">
        <button onClick={reveal}>
          {showAnswer ? 'Peida vastus' : 'Näita vastust'}
        </button>
        <button onClick={nextCard}>Järgmine</button>
        {showAnswer && (
          <button className="known" onClick={markCorrect}>
            Teadsin seda ✅
          </button>
        )}
        <button className="reset" onClick={reset}>
          Reset 🔁
        </button>
      </div>
    </div>
  )
}
