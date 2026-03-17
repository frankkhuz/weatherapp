// "use client";

// import axios from "axios";
// import { useEffect, useState } from "react";

// const TestApi = () => {
//   const [showndata, setDatashown] = useState(false);
//   const [postId, setPostId] = useState(""); // State for input value
//   const [postData, setPostData] = useState(null); // State to store fetched post data

//   useEffect(() => {
//     axios.get("https://jsonplaceholder.typicode.com/posts").then((res) => {
//       console.log("data gotten from api");
//       console.log(res.data);
//       console.log(`frank's shown data : ${showndata}`);
//     });
//   }, []); // This useEffect will run only once when the component mounts

//   useEffect(() => {
//     if (showndata) {
//       axios.get(`https://jsonplaceholder.typicode.com/posts/${}`).then((res) => {
//         console.log("data shown from api");
//         console.log(res.data);
//         console.log(`frank's shown data : ${showndata}`);
//       });
//     }
//   }, [showndata]); // This useEffect will run whenever the showndata state changes

//   const setShownData = () => {
//     setDatashown(true);
//   };

//   // Function to fetch post by ID from input
//   const fetchPostById = () => {
//     if (postId) {
//       axios
//         .get(`https://jsonplaceholder.typicode.com/posts/${postId}`)
//         .then((res) => {
//           console.log("Post data fetched:", res.data);
//           setPostData(res.data);
//         })
//         .catch((error) => {
//           console.error("Error fetching post:", error);
//           setPostData(null);
//         });
//     }
//   };

//   // Handle Enter key press
//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") {
//       fetchPostById();
//     }
//   };

//   return (
//     <div className="relative z-50 border bg-green-200 p-4">
//       <button className="border p-2 z-20 text-black" onClick={setShownData}>
//         test data
//       </button>

//       {/* Input section to fetch post by ID */}
//       <div className="mt-4">
//         <input
//           type="number"
//           placeholder="Enter Post ID (1-100)"
//           value={postId}
//           onChange={(e) => setPostId(e.target.value)}
//           onKeyPress={handleKeyPress}
//           className="border p-2 mr-2"
//           min="1"
//           max="100"
//         />
//         <button
//           onClick={fetchPostById}
//           className="border p-2 bg-blue-500 text-white"
//         >
//           Fetch Post
//         </button>
//       </div>

//       {/* Display fetched post data */}
//       {postData && (
//         <div className="mt-4 p-3 bg-white border rounded">
//           <h3 className="font-bold">Post #{postData.id}</h3>
//           <h4 className="font-semibold mt-2">{postData.title}</h4>
//           <p className="mt-2">{postData.body}</p>
//           <p className="text-sm text-gray-600 mt-2">
//             User ID: {postData.userId}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TestApi;
