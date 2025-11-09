import { InlineMath } from 'react-katex'

export default function Flashcard({ question, answer, showAnswer }) {
  const renderText = (text) => {
    // Teisenda \n -> <br> ja LaTeX sümbolid -> InlineMath komponendid
    const parts = text
      .replace(/\\n/g, '<br/>')
      .split(/(\$[^$]+\$)/g)
    return parts.map((part, i) =>
      part.startsWith('$') ? (
        <InlineMath key={i}>{part.replace(/\$/g, '')}</InlineMath>
      ) : (
        <span
          key={i}
          dangerouslySetInnerHTML={{ __html: part }}
        />
      )
    )
  }

  return (
    <div className="card">
      <div className="question">{renderText(question)}</div>
      {showAnswer && <div className="answer">{renderText(answer)}</div>}
    </div>
  )
}
