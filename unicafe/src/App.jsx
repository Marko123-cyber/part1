import { useState } from 'react'

const H1 = ({ text }) => <h1>{text}</h1>

const Button = ({ text, onClick }) => (
  <button onClick={onClick}>{text}</button>
)

const SingleLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad
  if (all === 0) {
    return (
      <div>
        <H1 text="Suggestions" />
        <p>No feedback given</p>
      </div>
    )
  }

  return (
    <div>
      <H1 text="Suggestions" />
      <table>
        <tbody>
          <SingleLine text="good" value={good} />
          <SingleLine text="neutral" value={neutral} />
          <SingleLine text="bad" value={bad} />
          <SingleLine text="all" value={all} />
          <SingleLine text="average" value={(good - bad) / all} />
          <SingleLine text="positive" value={(good / all) * 100 + " %"} />
        </tbody>
      </table>
    </div>
  )
}


const App = () => {
  const anecdotes = [
  'If it hurts, do it more often.',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, by definition, you are not smart enough to debug it.',
  'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
  'The only way to go fast, is to go well.'
]

  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))


  const maxVotes = Math.max(...votes)
  const topAnecdoteIndex = votes.indexOf(maxVotes)



  const handleGoodClick = () => setGood(good + 1)
  const handleBadClick = () => setBad(bad + 1)
  const handleNeutralClick = () => setNeutral(neutral + 1)

  const handleAnecdote = () => {
    const randomIndex = Math.floor(Math.random() * anecdotes.length)
    setSelected(randomIndex)
  }


  const handleVote = () => {
    const newVotes = [...votes]   
    newVotes[selected] += 1     
    setVotes(newVotes)            
  }



  return (
    <div>
      <H1 text="give feedback" />
      <Button text="Good" onClick={handleGoodClick} />
      <Button text="Neutral" onClick={handleNeutralClick} />
      <Button text="Bad" onClick={handleBadClick} />
      <br />
      <br />
      <Statistics good={good} bad={bad} neutral={neutral} />

      <p>{anecdotes[selected]}</p>
      <p>has {votes[selected]} votes</p>
      <Button text="vote" onClick={handleVote} />
      <Button text="Next anecdote" onClick={handleAnecdote} />
      <H1 text={"Anecdote with most votes"}></H1>
      <p>{anecdotes[topAnecdoteIndex]}</p>
      <p>has {maxVotes} votes</p>


    </div>
  )
}

export default App
