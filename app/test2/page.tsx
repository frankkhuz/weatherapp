// "use client";
// import axios from "axios";
// import React, { useEffect, useState } from "react";

// const Page = () => {
//   const [task, setTask] = useState([]);

//   useEffect(() => {
//     axios
//       .get(`https://jsonplaceholder.typicode.com/todos?_limit=10`)
//       .then((res) => {
//         console.log(res.data);
//         setTask(res.data);
//       });
//   }, []);

//   return (
//     <div>
//       {task.map((item) => (
//         <div
//           key={item.id}
//           style={{
//             marginBottom: "20px",
//             padding: "10px",
//             border: "1px solid #ccc",
//           }}
//         >
//           <h3>User ID: {item.userId}</h3>
//           <h4>ID: {item.id}</h4>
//           <p>Title: {item.title}</p>
//           <p>Completed: {item.completed ? "Yes" : "No"}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Page;
