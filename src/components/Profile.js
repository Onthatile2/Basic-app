import React from "react";

const user = {
    name: 'Onthatile Nthutang',
    imageUrl: 'https://www.samusicnews.co.za/wp-content/uploads/2023/08/BONANG-MATHEBA-banner.jpg',
    imageSize: 220,
  };
  
  export default function Profile() {
    return (
      <>
        <h1>{user.name}</h1>
        <img
          className="avatar"
          src={user.imageUrl}
          alt={'Photo of ' + user.name}
          style={{
            borderRadius:'180px',
            width: user.imageSize,
            height: user.imageSize
          }}
        />
      </>
    );
  }
  