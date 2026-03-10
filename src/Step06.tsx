import { useState } from "react";
import { Step06_Item } from "./Step06_Item";

function Step06() {
  const [tasks, setTasks] = useState<string[]>(["공부", "운동"]);

  return (
    <div>
      <h3>할 일 목록</h3>
      <ul>
        {tasks.map((tasks, i) => (
          <Step06_Item key={i} text={tasks} />
        ))}
      </ul>
    </div>
  );
}

export default Step06;
