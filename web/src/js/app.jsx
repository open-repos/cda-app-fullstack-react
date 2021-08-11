import React ,{useEffect,useState} from 'react'

const App = () => {
    
//useState va permettre d'être trigger par le useEffect . 
// le premier paramètre sera mis à jour avec le set""
const [title, setTitle] = useState('Hello')
const [counter, setCounter] = useState(0)
const [isLoading, setIsLoading] = useState(true)

console.log('title:', title)


//useEffect va 'trigger' quand le composant est monté  et quand il s'update
// 1er paramètre fonction ciblé 
// 2eme paramètre on indique QUAND on doit cibler le contenu.
useEffect(()=>{
    console.log('App has been mounted')
}, [])

//useEffect va 'trigger' quand le composant est monté  et quand il s'update
// 1er paramètre fonction ciblé 
// 2eme paramètre on indique QUAND on doit cibler le contenu. ICI quand le counter change
useEffect(()=>{
    console.log('App has been mounted : Counter ')
}, [counter])

useEffect(()=>{
    console.log('App has been mounted : isLoading ')
}, [isLoading])



const handleClick = (e) => {
    setTitle('Nouveau titre')
setCounter(counter+1)
if(counter===5) setIsLoading(false)
}
  // Template HTML equivalent angular  
    return (
        // on met ce React fragment "<>" pour avoir un seul wrapper 
        <>
        {isLoading && <div>Loading</div>}
        <div className="app-wrapper">
        <h1>{title} with {counter}</h1>
        <button onClick={handleClick} >Change my title</button>
        </div>
        </>
    )
}

export default App