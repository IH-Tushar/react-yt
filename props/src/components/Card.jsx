import React from 'react'

const Card = (props) => {
return (
    <div className='parent'>

    <div className='card'>
        <img src="https://plus.unsplash.com/premium_photo-1752856416727-c54531a650fe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDU1fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D" alt="" />
        <h1>{props.user}</h1>
        <p>I’m a Full Stack Web Developer specializing in React, Node.js, and modern API integration. I build fast, scalable, and user-focused applications that help businesses grow. With experience in both frontend and backend, I turn ideas into real, functional products with clean architecture and smooth user experience.</p>
        <button>View Profile</button>
    </div>
    </div>
)
}

export default Card
