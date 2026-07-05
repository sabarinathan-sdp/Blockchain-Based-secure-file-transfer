import React from "react";
import Image from "next/image";
import Style from "./UserCard.module.css";
import images from "../../assets";
const UserCard = ({ el, i, addFriends }) => {
  return (
    <div className={Style.UserCard}>
      <div className={Style.UserCard_box}>
        <Image
          className={Style.UserCard_box_img}
          src={images[`image${i + 1}`]}
          alt="user"
          width={100}
          height={100}
        />
          
        <div className={Style.UserCard_box_info}>
         <h3>{el.name}</h3>
          <p>{el.accountAddress}</p>
          <button
            onClick={() =>
              addFriends({ name: el.name, userAddress: el.accountAddress })
            }
          >
            Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
