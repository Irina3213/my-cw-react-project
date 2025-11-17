// import CatInfo from "../Catinfo/CatInfo";
// import cats from "../../cats.json";
import { useState } from "react";
import ClickCounter from "../ClickCounter";
import CountDisplay from "../CountDisplay";

import TagManager from "../TagManager";

// const id = 10;
// const username = `dave.norton ${id}`;

// function App() {
//   const handleClick = () => {
//     console.log("hello, Click");
//   };
//   return (
//     <>
//       <h1>State of React</h1>
//       <p>Lorem ipsum dolor sit amet.</p>
//       <button onClick={handleClick}>Click me</button>
{
  /* {cats.map((cat) => (
        <CatInfo key={cat.id} cat={cat} />
      ))} */
}
{
  /* <img src="../src/assets/react.svg" alt="react" width={320} />
      <p>
        {username} {2 + 2}
        {username.toUpperCase()} {`${username}_${id}`}
      </p>
      <p className="my-class">Hello world</p> */
}
{
  /* <CatInfo cat={cat} /> */
}
{
  (" ");
}
{
  /* <CatInfo
    //     name="Sir Pounce-a-lot"
    //     image="https://cataas.com/cat/says/Meow"
    //     age={2}
    //     available={true}
    //   />
    //   <CatInfo
    //     name="Meowzilla"
    //     image="https://cataas.com/cat/says/Roar"
    //     age={3}
    //     available={true}
    //   />
    //   <CatInfo
    //     title="Fluffington III"
    //     image="https://cataas.com/cat/says/Purr"
    //     age={3}
    //     available={false}
    //   />
    //   <CatInfo
    //     title="Captain Purr"
    //     image="https://cataas.com/cat/says/Howdy"
    //     age={4}
    //     available={true}
    //   /> */
}
{
  (" ");
}
{
  /* <CatInfo
    //     title="The Great Catsby"
    //     image="https://cataas.com/cat/says/Welcome"
    //     age={4}
    //     available={false}
    //   /> */
}
//     </>
//   );
// }

// export default App;

//===========================
export default function App() {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => {
    setCount((prevCount) => {
      return prevCount + 1;
    });
  };

  const handleDecrement = () => {
    setCount((prevCount) => {
      if (prevCount > 0) {
        return prevCount - 1;
      }
      return prevCount;
    });
  };
  return (
    <>
      <h1>State in React</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iure, rem!
      </p>
      <CountDisplay count={count} />

      <ClickCounter
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />
      <TagManager />
    </>
  );
}
