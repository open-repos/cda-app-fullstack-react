import React ,{useEffect,useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom'

//Our parents containers
import {Login} from './pages/login'
import Home from './pages/home'
import {Posts}  from './pages/posts'
import {Register}  from './pages/register'


// TEST OK PAR RAPPORT AU LIVECODING DE MERCREDI 11 AOUT
// const App = () => {
    
// //useState va permettre d'être trigger par le useEffect . 
// // le premier paramètre sera mis à jour avec le set""
// const [title, setTitle] = useState('Hello')
// const [counter, setCounter] = useState(0)
// const [isLoading, setIsLoading] = useState(true)

// console.log('title:', title)


// //useEffect va 'trigger' quand le composant est monté  et quand il s'update
// // 1er paramètre fonction ciblé 
// // 2eme paramètre on indique QUAND on doit cibler le contenu.
// useEffect(()=>{
//     console.log('App has been mounted')
// }, [])

// //useEffect va 'trigger' quand le composant est monté  et quand il s'update
// // 1er paramètre fonction ciblé 
// // 2eme paramètre on indique QUAND on doit cibler le contenu. ICI quand le counter change
// useEffect(()=>{
//     console.log('App has been mounted : Counter ')
// }, [counter])

// useEffect(()=>{
//     console.log('App has been mounted : isLoading ')
// }, [isLoading])



// const handleClick = (e) => {
//     setTitle('Nouveau titre')
// setCounter(counter+1)
// if(counter===5) setIsLoading(false)
// }
//   // Template HTML equivalent angular  
//     return (
//         // on met ce React fragment "<>" pour avoir un seul wrapper 
//         <>
//         {isLoading && <div>Loading</div>}
//         <div className="app-wrapper">
//         <h1>{title} with {counter}</h1>
//         <button onClick={handleClick} >Change my title</button>
//         </div>
//         </>
//     )
// }


const App = () => {
    const dispatch = useDispatch();
    const appState = useSelector(state => state.app)

    useEffect(() => {

        dispatch({ type: "APP_INIT" })

        setTimeout(() => {
            dispatch({ type: "APP_READY" })
        }, 2000)
    }, [])

    console.log('APP global state : ', appState)

    return (
        <Router>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                    <li>
                        <Link to="/register">Register</Link>
                    </li>
                    <li>
                        <Link to="/posts">Post</Link>
                    </li>
                </ul>
            </nav>
            <Switch>
                <Route path="/" exact component={Home} />
                <Route path="/login" component={Login} />
                <Route path="/register" component={Register}/>
                <Route path="/posts" component={Posts}/>
            </Switch>
        </Router>
         

    )
}



export default App