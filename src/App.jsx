import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StartButton from './components/StartButton'
import Question from './components/Question'
import AnswerForm from './components/AnswerForm'
import SubmitButton from './components/SubmitButton'
import Score from './components/Score'
import QuestionsSize from './components/QuestionsSize'

function App() {

  const [running, setRunning] = useState(false)
  const [questions, setQuestions] = useState([])
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState(false)
  const [score, setScore] = useState(0)

  function startNewQuiz() {
    console.log('Fetching new quiz from API ...')
    fetch('https://opentdb.com/api.php?amount=5&type=boolean')
    .then(response => response.json()) 
    .then(data => {
      console.log(data.results)
      setQuestions(data.results)
      setRunning(true)
      setScore(0)
    })
  }

  function checkAnswer() {
    let correct = false 
    if (questions[idx]['correct_answer'] == "True") {
      correct = true
    }
    if (answer == correct) {
      setScore(score + 1)
    }

    if(idx < 4) {
      setIdx(idx + 1)
    }
    else {
      setRunning(false)
    }
  }

  return (
    <>
      <h1>Quiz App</h1>
      <StartButton callback={startNewQuiz} running={running} />
      <Question data={questions} idx={idx} running={running} />
      <AnswerForm callback={setAnswer} />
      <SubmitButton callback={checkAnswer} running={running} />
      <Score score={score} />
      <QuestionsSize questions={questions} />
    </>
  )
}

export default App
