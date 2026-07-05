import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Style from './Chat.module.css';
import images from '../../assets';
import { converTime } from '../../Utils/apiFeature';
import { Loader } from '../index';
import IPFS from '../IPFS/IPFS';

const Chat = ({
  functionName,
  readMessage,
  friendMsg,
  account,
  userName,
  loading,
  currentUserName,
  currentUserAddress,
  readUser,
}) => {
  const [message, setMessage] = useState('');
  const [chatData, setChatData] = useState({
    name: '',
    address: '',
  });
  const [isReady, setIsReady] = useState(false);

  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;

    setIsReady(true);
    setChatData(router.query);
    readMessage(router.query.address);
  }, [router.isReady]);

  useEffect(() => {
    if (chatData.address && isReady) {
      readMessage(chatData.address);
      readUser(chatData.address);
    }
  }, [chatData, isReady]);

  const handleFileUpload = () => {
    console.log('File uploaded');
  };

  const handleClick = () => {
    if (message.startsWith('cid:')) {
      setMessage(<a href={message}>{message}</a>);
    }
  };

  const sendMessage = () => {
    if (message.trim() !== '') {
      functionName({ msg: message, address: router.query.address });
      setMessage('');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      sendMessage();
    }
  };

  if (!isReady) {
    return <Loader />;
  }

  return (
    <div className={Style.Chat}>
      {currentUserName && currentUserAddress ? (
        <div className={Style.Chat_user_info}>
          <Image src={images.username} alt="image" width={40} height={40} />
          <div className={Style.Chat_user_info_box}>
            <h4>{currentUserName}</h4>
            <p className={Style.show}>{currentUserAddress}</p>
          </div>
        </div>
      ) : (
        ''
      )}

      <div className={Style.Chat_box_box}>
        <div className={Style.Chat_box}>
          <div className={Style.Chat_left}>
            {friendMsg.map((el, i) => (
              <div key={i + 1}>
                {el.sender == chatData.address ? (
                  <div className={Style.Chat_box_left_receiver}>
                    <div className={Style.Chat_box_receiver_info}>
                      <Image
                        src={images.recivericon}
                        alt="image"
                        width={20}
                        height={20}
                      />
                      <span>
                        {chatData.name}{' '}
                        <small>Time: {converTime(el.timestamp)}</small>
                      </span>
                    </div>
                    {el.msg.startsWith('CID:') ? (
                      <p>
                        Click CID to view:{' '}
                        <a href={el.msg.substring(4)} target="_blank">
                          {el.msg.substring(26)}
                        </a>
                      </p>
                    ) : (
                      <p>{el.msg}</p>
                    )}
                  </div>
                ) : (
                  <div className={Style.Chat_box_right_sender}>
                    <div className={Style.Chat_box_sender_info}>
                      <Image
                        src={images.username}
                        alt="image"
                        width={20}
                        height={20}
                      />
                      <span>
                        {userName}{' '}
                        <small>Time: {converTime(el.timestamp)}</small>
                      </span>
                    </div>
                    {el.msg.startsWith('CID:') ? (
                      <p>
                        Click CID to view:{' '}
                        <a href={el.msg.substring(4)} target="_blank">
                          {el.msg.substring(26)}
                        </a>
                      </p>
                    ) : (
                      <p>{el.msg}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {currentUserName && currentUserAddress ? (
        <div className={Style.Chat_box_send}>
          <div className={Style.Chat_box_send_img}>
            
              <IPFS setMessage={setMessage} handleFileUpload={handleFileUpload} />

            <input
              type="text"
              placeholder="type your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress} // Handle "Enter" key press
            />

            {loading ? (
              <Loader />
            ) : (
              <Image
                src={images.send}
                alt="file"
                width={40}
                height={40}
                onClick={sendMessage} 
              />
            )}
          </div>
        </div>
      ) : (
        ''
      )}
    </div>
  );
};

export default Chat;
