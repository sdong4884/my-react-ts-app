import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Step01 from "./Step01.tsx";
import Step02 from "./Step02.tsx"; // props type 선언
import Step03 from "./Step03.tsx"; // counter 예제
import Step04 from "./Step04.tsx"; // useState 사용시 type 선언 <string>
import Step05 from "./Step05.tsx"; // useState 사용시 type 선언 <string[]>
import Step06 from "./Step06.tsx"; // 할 일 목록 : components props type
import Step07 from "./Step07.tsx"; // input : ChangeEvent<HTMLInputElement>
import Step08 from "./Step08.tsx"; // timer 예제
import Step09 from "./Step09.tsx"; // 할일 목록 예제
import Step10 from "./Step10.tsx"; // 회원 목록 예제

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Step01 />
    <Step02 name="Tom" />
    <Step03 />
    <Step04 />
    <Step05 />
    <Step06 />
    <Step07 />
    <Step08 />
    <Step09 />
    <Step10 />
  </StrictMode>,
);
