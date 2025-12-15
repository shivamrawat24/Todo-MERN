import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Behind.css';

function Behind() {
    const [input, setInput] = useState('');
    const [tasks, setTasks] = useState([]);

    useEffect(()=>{
      axios.get('http://localhost:5000/tasks')
        .then(res=> setTasks(res.data.map(t => ({ ...t, id: t._id }))))
        .catch(()=>{});
    },[]);

    function addTask(){
       if(!input.trim()) return;
       const payload = { text: input.trim() };
       axios.post('http://localhost:5000/tasks', payload)
        .then(res => {
          const task = { ...res.data, id: res.data._id };
          setTasks(prev => [task, ...prev]);
          setInput('');
        })
        .catch(err=> console.error(err));
    }

    function removeTask(id){
      axios.delete(`http://localhost:5000/tasks/${id}`)
        .then(()=> setTasks(prev => prev.filter(t => t.id !== id)))
        .catch(()=>{});
    }

    function toggleTask(id){
      const task = tasks.find(t => t.id === id || t._id === id);
      if(!task) return;
      const newDone = !task.done;
      axios.put(`http://localhost:5000/tasks/${id}`, { done: newDone })
      .then(res => {
        const updated = { ...res.data, id: res.data._id };
        setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
      }).catch(()=>{});
    }

  return (
    <div className='behind'>
      <div className="user-work">
        <input
          type="text"
          id='userinput'
          placeholder='List your day'
          value={input}
          onChange={(e)=>setInput(e.target.value)}
          onKeyDown={(e)=> { if(e.key === 'Enter') addTask(); }}
        />
        <button onClick={addTask}>Add</button>
      </div>
      <hr /><hr />
      <div className='user-details'>
        <h2>Displaying</h2>
        {tasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <ul>
            {tasks.map(task => (
              <li key={task.id} className={task.done ? 'done' : ''}>
                <input type="checkbox" checked={task.done} onChange={()=>toggleTask(task.id)} className='inputt' />
                <span>{task.text}</span>
                <button className='remove' onClick={()=>removeTask(task.id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Behind
