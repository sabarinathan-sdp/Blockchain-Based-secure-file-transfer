import React, { useState, useContext } from "react";
import Image from "next/image";
import Style from "./Chatuser.module.css";
import images from "../../assets";
import Card from "../Card/Card";
import Chat from "../Chat/Chat";
import { ChatAppContect } from "../../Context/ChatAppContext";

const Friend = () => {
    const {
    sendMessage,
    account,
    friendLists,
    readMessage,
    userName,
    loading,
    friendMsg,
    currentUserName,
    currentUserAddress,
    readUser,
  } = useContext(ChatAppContect);

  return (
    <div className={Style.chatuser}>      
      <div className={Style.chatuser_box}>
        <div className={Style.chatuser_box_left}>
          {friendLists.map((el, i) => (
            <Card
              key={i + 1}
              el={el}
              i={i}
              readMessage={readMessage}
              readUser={readUser}
            />
          ))}
        </div>
        <div className={Style.Friend_box_right}>
          <Chat
            functionName={sendMessage}
            readMessage={readMessage}
            friendMsg={friendMsg}
            account={account}
            userName={userName}
            loading={loading}
            currentUserName={currentUserName}
            currentUserAddress={currentUserAddress}
            readUser={readUser}
          />
        </div>
       </div>
    </div>)
};

export default Friend;
