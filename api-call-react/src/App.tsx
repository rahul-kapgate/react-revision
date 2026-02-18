
// ------------------------------------ Fetch ----------------------------------------------------

// import { useEffect, useState } from "react";
// import "./App.css";

// interface User {
//   name : string;
//   followers :number;
// }

// function App() {
//   const [user, setUser] = useState<User | null>(null);

//   function ApiCall() {
//     fetch("https://api.github.com/users/rahul-kapgate")
//       .then((res) => res.json())
//       .then((data) => setUser(data))
//       .catch((err) => console.log(err));
//   }


//   useEffect(() => {
//     ApiCall();
//   }, []);

//   return (
//     <>
//       <h1>{user?.name}</h1>
//       <h1>{user?.followers}</h1>
//     </>
//   );
// }

// export default App;



import axios from "axios";
import { useState } from "react";

function App() {


  const [user, setUser]  = useState([])

  async function getUser(){
  try {
    const respsonse  = await axios.get("https://api.github.com/users/rahul-kapgate")
    console.log(respsonse.data.name)
      setUser(respsonse.data)
  } catch (error) {
    console.error(error)
  }
}


getUser();

  return (
    <div>{user?.name}</div>
  )
}

export default App