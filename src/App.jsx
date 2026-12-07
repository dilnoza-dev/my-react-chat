import React, { useEffect, useState } from 'react'
import User from './components/User'
import InstallBanner from './components/InstallBanner'
import img from "./assets/images/images1.jpg"
import img2 from "./assets/images/quyoncha.png"

// LOCALSTORAGE LOAD: saqlangan xabarlar ilova ochilganda bir marta o'qiladi
function loadMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem("messages"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function App() {
  const [messages, setMessages] = useState(loadMessages);

  // LOCALSTORAGE SAVE
  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  const sendMessages = (user, text) => {
    const newMessage = {
      id : Date.now(),
      user: user,
      text: text,
      time: new Date().toLocaleTimeString().slice(0,5),
      
    }

    setMessages(prev => [...prev, newMessage])
  }
  console.log(messages);
  const users = {
    Dilnoza : img2,
    Dilobar : img
  }



  return (
    <>
    <InstallBanner />
    <div className='users'>
      <User
        user="Dilnoza"
        img={img2}
        messages={messages}
        sendMessages={sendMessages}
        setMessages={setMessages}
        users={users}
      />
      <User
        user="Dilobar"
        img={img}
        messages={messages}
        sendMessages={sendMessages}
        setMessages={setMessages}
        users={users}
      />
    </div>
    </>
  )
}

export default App
