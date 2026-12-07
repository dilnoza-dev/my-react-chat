import React, { useEffect, useRef, useState } from 'react';
import "../assets/styles.scss";
import { IoIosSend } from "react-icons/io";
import Xabarlar from './Xabarlar';

function User({ user, img, messages, sendMessages, setMessages, users }) {

  // SEND INPUT
  const [text, setText] = useState("");

  // EDIT STATE
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const textareaRef = useRef(null);

  const maxRows = 6;
  const rowHeight = 18;
  const minRows = 1;

  // MESSAGE SIDE
  const getMessageSide = (messageUser, currentUser) => {
    return messageUser === currentUser ? "right" : "left";
  };

  // EDIT BOSISH
  const handleEdit = (mes) => {
    setEditingId(mes.id);
    setEditText(mes.text);
  };

  // SAVE EDIT
  const handleSave = () => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === editingId
          ? { ...msg, text: editText }
          : msg
      )
    );

    setEditingId(null);
    setEditText("");
  };

  // CANCEL EDIT
  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  // SEND MESSAGE
  const handleSend = () => {
    if (text.trim() === "") return;
    sendMessages(user, text);
    setText("");
  };

  // LOCALSTORAGE: xabarlarni yuklash va saqlash App.jsx'da (bir marta) bajariladi

  // AUTO RESIZE TEXTAREA
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";

    const maxHeight = maxRows * rowHeight;
    const minHeight = minRows * rowHeight;

    const newHeight = Math.min(
      Math.max(textarea.scrollHeight, minHeight),
      maxHeight
    );

    textarea.style.height = newHeight + "px";
    textarea.style.overflowY =
      textarea.scrollHeight > maxHeight ? "auto" : "hidden";

  }, [text]);

  return (
    <div className='user'>
      <div className="card">

        {/* HEADER */}
        <nav className="nav">
          <img className='img' src={img} alt="" />
          <h1 className="title">{user}</h1>
        </nav>

        <hr />

        {/* MESSAGES COMPONENT */}
        <Xabarlar
          messages={messages}
          setMessages={setMessages}
          users={users}
          currentUser={user}
          getMessageSide={getMessageSide}
          editingId={editingId}
          editText={editText}
          setEditText={setEditText}
          handleEdit={handleEdit}
          handleSave={handleSave}
          handleCancel={handleCancel}
        />

        {/* SEND INPUT */}
        <div className="input">

          <textarea
            ref={textareaRef}
            value={text}
            placeholder="xabar"
            className="input__text"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />

          <button
            className="input__btn"
            onClick={handleSend}
          >
            <IoIosSend />
          </button>

        </div>

      </div>
    </div>
  );
}

export default User;