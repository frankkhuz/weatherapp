// "use client";
// import axios from "axios";
// import React, { useEffect, useState } from "react";

// const page = () => {
//   const [task, setTask] = useState([]);

//   useEffect(() => {
//     axios
//       .get(`https://jsonplaceholder.typicode.com/todos?_limit=10`)
//       .then((res) => {
//         console.log(res);
//         setTask(res.data);
//       });
//   }, []);

//   return (
//     <div>
//       {task.map((items) => (
//         <div key={items.id}>
//           <h3>userID :{items.userid}</h3>
//           <h4>ID: {items.id}</h4>
//           <p>TITLE : {items.title}</p>
//           <p>COMPLETED:{items.completed ? "yes" : "no"}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default page;
