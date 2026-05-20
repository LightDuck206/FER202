// let today = new Date().toDateString();
// let time = new Date().toLocaleTimeString();
import './App.css';
// function Header(){
//   const name = "Le Duc";
//   const friend = ['Alice', 'Bob', 'Charlie'];
//   const isFriend = true;
//   const person = {
//     name: 'john',
//     age: 30,
//     city: 'New York'
//   };
//   return (
//     <div>
//       <h1>Welcome to my app</h1>
//       <p>this is a simple react application</p>
//       <p>My name is <strong>{name}</strong></p>
//       <p>Current date and time: {today} {time}</p>
//       <p>My friends are: {friend.join(`, `)}</p>
//       <p>2+3 = {2+3}</p>
//       <p>{isFriend ? "You are a friend" : "Please log in"}</p>
//       <p>His name is {person.name}. He is {person.age} years old and he live in {person.city}</p>
//     </div>
//   )
// }
import { useState } from 'react';

const title = ["Welcome to my JSX", "This is my app", "Stupid skibidi"]
function randomTitle(){
  const randomIndex = Math.floor(Math.random() * title.length);
  return title[randomIndex];
}

function Header2(){
  const [showImage, setShowImage] = useState(false);
  const myself = {
    name: 'Le Duc',
    age: 19,
    city: 'Quang Ninh'
  };
  const hobby = ['Game', 'Sport'];
  const status = true;
  return (
    <div>
      <h1>{randomTitle()}</h1>
      <p>My name is {myself.name}. I'm {myself.age} years old and I live in {myself.city}</p>
      <p>{status ? "You are online" : "You are offline"}</p>
      <p>My hobbies: </p>
      <ul>
        {hobby.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      {/* 3. Tạo nút bấm. Khi click sẽ đảo ngược trạng thái của showImage */}
      <button onClick={() => setShowImage(!showImage)}>
        {showImage ? 'Hide image' : 'Show image'}
      </button>

      {/* 4. Điều kiện hiển thị ảnh: Nếu showImage là true thì render thẻ <img> */}
      {showImage && (
        <div style={{ marginTop: '15px' }}>
          <img 
            src="https://picsum.photos/300/200" 
            alt="Random" 
            style={{ borderRadius: '8px' }}
          />
        </div>
      )}
    </div>
  )
  
}

function App() {
  return(
    <div>
      <Header2></Header2>
    </div>
  )
}

export default App
