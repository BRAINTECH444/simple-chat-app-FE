
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState(["Start!!!","Hello"]);
  //@ts-ignore
  const wsRef = useRef();
  useEffect(()=>{
    const ws = new WebSocket("http://localhost:8080");
    ws.onmessage = (event) =>{
      //@ts-ignore
      setMessages(m => [...m, event.data]);
    }
    wsRef.current = ws;
    ws.onopen = () =>{
      ws.send(JSON.stringify({
        type:"join",
        payload:{
          roomId:"123"
        }
      }))
    }
    return ()=>{
      ws.close();
    }
  },[])  

  return (
    <div className='h-screen bg-black'>
      <br /> <br /> <br />
      <div className='h-[80vh]'>
        {messages.map(message => <div className='m-8'><span className='bg-white text-black rounded p-4 m-4'>{message}</span></div>)}
      </div>
      <div className='w-full bg-white flex p-4'>
          <input type="text" id="message" placeholder='type message' className='flex-1'/>
          <button onClick={()=>{
            //@ts-ignore
            const msg = document.getElementById("message")?.value;
            //@ts-ignore
            wsRef.current.send(JSON.stringify({
              type:"chat",
              payload:{
                message: msg
              }
            }));
          }}  className='bg-purple-600 text-white p-4'>Send Message</button>
      </div>
    </div>
  )
}

export default App
