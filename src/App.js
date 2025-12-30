import { useEffect, useState } from 'react';
import './App.css';
import SingleCard from './components/SingleCard';



const cardImage = [
  { src: process.env.PUBLIC_URL + "/img/1.PNG", matched: false },
  { src: process.env.PUBLIC_URL + "/img/2.PNG", matched: false },
  { src: process.env.PUBLIC_URL + "/img/3.PNG", matched: false }
];


function App(){

   const [cards,setCards]=useState([])
   const [choiceOne,setchoiceOne]=useState(null)
   const [choiceTwo,setchoiceTwo]=useState(null)
   const [disabled, setDisabled]=useState(false)
   const [turns,setTurns]=useState(0)

  const shuffleCard = () => {
    const shuffledCard = [ ...cardImage , ...cardImage]
    .sort(()=>Math.random()-0.5)
    .map( (card)=>({...card, id : Math.random()}))
    setCards(shuffledCard)
    setchoiceOne(null)
    setchoiceTwo(null)
    setTurns(0)
  }
  

  const handleChoice = (card)=>{
   
      choiceOne ? setchoiceTwo(card) : setchoiceOne(card)
    
  }


    useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.src === choiceTwo.src) {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.src === choiceOne.src ? { ...card, matched: true } : card
          )
        );
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);
  

  const resetTurn =()=>{
    setchoiceOne(null)
    setchoiceTwo(null)
    setDisabled(false)
    setTurns((prevTurn) => prevTurn+1)
  }
  
  useEffect(()=>{shuffleCard()},[])

  return(
    <div className='App'>
      <h1>Memory Game</h1>
      <button onClick={shuffleCard}>New Game</button>
     <div className='card-grid'>
        {cards.map((card) => (
          <SingleCard
            key={card.id}
            card={card}
            handleChoice={handleChoice}
            flipped={card === choiceOne || card === choiceTwo || card.matched}
            disabled={disabled}
          />
        ))}
      </div>
      <p>turns:{turns}</p>
    </div>
    
  )
}

export default App;