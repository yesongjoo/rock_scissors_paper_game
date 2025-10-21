import { useState } from "react";
import "./App.css";
import { Box } from "./Box";
import Button from "./Button";

function App() {
  const [youImg, setYouImg] = useState(null); // 내가 선택한 이미지
  // const [comImg, setComImg] = useState(null); // 컴퓨터가 선택한 이미지

  const images = {
    rock: "https://www.svgrepo.com/show/314131/hand-rock-solid.svg",
    scissors: "https://www.svgrepo.com/show/314132/hand-scissors.svg",
    paper: "https://www.svgrepo.com/show/314117/hand-paper-solid.svg",
  };

  const choices = Object.keys(images); // ['rock', 'scissors', 'paper']

  function play(choice) {
    // 내가 선택한 이미지
    setYouImg(images[choice]);
    console.log(youImg);

    // 컴퓨터는 랜덤 선택
    // const random = choices[Math.floor(Math.random() * 3)];
    // setComImg(images[random]);
    // console.log(youImg, comImg);
  }

  return (
    <section>
      <div className="container">
        <div className="boxes">
          <Box user="You" img={youImg} />
          <Box user="Computer" />
        </div>

        <div className="buttons">
          <Button onClick={() => play("rock")} img={images.rock} />
          <Button onClick={() => play("scissors")} img={images.scissors} />
          <Button onClick={() => play("paper")} img={images.paper} />
        </div>
      </div>
    </section>
  );
}

export default App;
