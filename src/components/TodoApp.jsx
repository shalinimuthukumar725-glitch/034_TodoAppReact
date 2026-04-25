import React, { useState } from 'react'

function TodoApp() {
    const[date,setDate]=useState([])
    const[inputs,setInputs]=useState('')
    const[output,setOutput]=useState('')

    const addTodo =() =>{
        if (inputs&&output.trim()) {
            setDate([...date,[inputs,output]])
            setInputs('') 
            setOutput('') 
        }
    }

  return (
    <div >
        <h2>my To-Do List :</h2>

        <input 
        type="text"
        value={inputs} 
        onChange={(e)=>setInputs(e.target.value)}
        placeholder='todo item'
        /> 
        <h2>Target Date  :</h2>
        <input 
        type="date"
        value={output} 
        onChange={(e)=>setOutput(e.target.value)}
        /> 

        <button onClick={addTodo}>print</button><br /><br /> <br />

        <table>
            <thead>
                <tr>
                    <th>NUMBER</th>
                    <th>MY TODO-LISTS</th>
                    <th>TARGET DATE</th>
                </tr>
                </thead>
            <tbody>
                 {date.map((num,index)=>(
            <tr key={index}>
                <td>{index+1}</td>
                <td>{num[0]}</td>
                <td>{num[1]}</td>
             </tr>
                 ))}
            </tbody>
        </table>
           
        
    </div>
  )
}

export default TodoApp