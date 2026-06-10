import ViewCounter from './Components/ViewCounter';
import ViewText from './Components/ViewText';
import { useState, useMemo, useCallback } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "Ahmed" });


  /*
  
  // we use {useMemo (()=>{},[])} because it's used with
  // ref types like (objects, arrays and functions (that have return only))
  // with other functions we use useCallback
  const name = useMemo (()=>{
    return { name: "Ahmed" };
  }, []); 
  
  
  */

 // another useMemo to use name / as a state instead of const
 const name = useMemo (()=>{
  return user;
 }, [user]);





    
  const counterHandler = ()=>{
    setCount ((prev)=>prev+1)
  }


  const ageHandler = useCallback(()=>{
        setUser ((prev) => {

        if(!prev.age){
          return {...prev, age:30}  // this will make the output state happens in the
          // viewText and reflected on real dom
          // but the console.log of others will happen also when we click on it 
          //  why? because it works like this {...prev, age: 30}
          // and when u click it happens like {...prev, age: 30, age:30}

        } else {
          return prev;

        }




        // to solve this you make a condition to make sure it's already exists or not
        // if empty (!user.age) then return {...prev, age:30}
        // if it exists then return prev
        // (ecatly like the conditions we did above)

      }
      )
  },[])


  // the previous was 
  /*
  const ageHandler = ()=>{
    console.log ("affAge"),[]}
  */



  return (
    <div className="App">
      <h1>React level 1 part 3 ((performance))</h1>
      <ViewCounter num={count} numHandler={counterHandler} />
      <ViewText text = {name} addAge = {ageHandler} />
    </div>
  );
}

export default App;
