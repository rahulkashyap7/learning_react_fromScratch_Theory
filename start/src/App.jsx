import { useState } from "react";
import Create from "./components/Create"
import Read from "./components/Read"

const App = () => {
  const [users, setusers] = useState([
    { name: "Rahul", age: 23 },
    { name: "Test", age: 26 },
    { name: "Random", age: 18 },
  ]);

  return (
    <div>
      <Create users={users} setusers={setusers} />
      <Read users={users} setusers={setusers} />
    </div>
  );
};

export default App;