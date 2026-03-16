import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar';
import Posts from './pages/post';
import Comments from './pages/comments';
import Users from './pages/user';
import Photos from './pages/photos';
import UserInfo from './pages/userInfo';
import UserPosts from './pages/userPosts';



import { getDoctors } from './aidfast/test';


// function App() {
// const [posts, setPosts] = useState([]);

//GET Request
// useEffect(async () => {
//   // fetch('https://jsonplaceholder.typicode.com/posts')
//   //   .then(Response => Response.json())
//   //   .then((data) => setPosts(data))

//   const response = await fetch('https://jsonplaceholder.typicode.com/posts',
//     {
//       method: 'GET',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify()
//     }
//   )
//   const data = await response.json();
//   setPosts(data);
// }, []);

// useEffect(() => {
//   const getPost = async () =>{
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts')
//       const data = await res.json();
//       setPosts(data);
//   }
//   getPost();
// },[])


// POST Request
//   const addPost = async () => {
//     const response = await fetch('https://jsonplaceholder.typicode.com/posts',
//       {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           title: 'Sowmik Roy',
//           body: 'This is a post request',
//           userId: 1
//         })
//       }
//     )
//     const data = await response.json();
//     console.log(data);
//   };


//   useEffect(() => {
//   const fetchPosts = async () => {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const data = await res.json();
//     setPosts(data);
//   }
//   fetchPosts();
// }, []);


// PUT Request
// const updatePost = async () => {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1',
//     {
//       method: 'PUT',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({
//         id: 1,
//         title: 'Sowmik Roy',
//         body: 'This is a post request',
//         userId: 1
//       })
//     }
//   )
//   const data = await response.json();
//   console.log(data);
//   setPosts(posts.map((post) => post.id === 1 ? data : post));
// }
// useEffect(() => {
//   const fetchPosts = async () => {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const data = await res.json();
//     setPosts(data);
//   }
//   fetchPosts();
// }, []);


// DELETE Request
// const deletePost = async () => {
//   await fetch('https://jsonplaceholder.typicode.com/posts/1',
//     {
//       method: 'DELETE',
//     }
//   )
//   setPosts(posts.filter((post) => post.id !== 1));
// }
// useEffect(() => {
//   const fetchPosts = async () => {
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const data = await res.json();
//     setPosts(data);
//   }
//   fetchPosts();
// }, []);


// Using Axios GET Request
// useEffect(()=>{
//   // axios.get('https://jsonplaceholder.typicode.com/posts')
//   // .then((res) => {
//   //   setPosts(res.data);
//   // })
//   const getPosts = async()=>{
//     const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
//     setPosts(res.data);
//   }
//   getPosts();
// },[])


// Using Axios POST Request
// const addPost  = async()=>{
//   const res = await axios.post('https://jsonplaceholder.typicode.com/posts',{
//     title: 'Sowmik Roy',
//     body: 'This is a post request',
//     userId: 1
//   })
//   console.log(res.data);
//   setPosts([...posts, res.data]);
// }


// Using Axios PUT Request
// const updatePost = async () => {
//   const res = await axios.put('https://jsonplaceholder.typicode.com/posts/1', {
//     id: 1,
//     title: 'Sowmik Roy',
//     body: 'This is a post request',
//     userId: 1
//   })
//   console.log(res.data);
//   setPosts(posts.map((post) => post.id === 1 ? res.data : post));
// }
// useEffect(() => {
//   const fetchPosts = async () => {
//     const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
//     setPosts(res.data);
//   }
//   fetchPosts();
// }, []);


// Using Axios DELETE Request
// const deletePost = async () => {
//   await axios.delete('https://jsonplaceholder.typicode.com/posts/1');
//   setPosts(posts.filter((post) => post.id !== 1));
// }
// useEffect(() => {
//   const fetchPosts = async () => {
//     const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
//     setPosts(res.data);
//   }
//   fetchPosts();
// }, []);


// Using Axios DELETE Request 
// const deletePost = async()=>{
//   const res = await axios.delete('https://jsonplaceholder.typicode.com/posts/1');
//   setPosts(posts.filter((post) => post.id !== 1));
// }
// useEffect(() => {
//   const fetchPosts = async () => {
//     const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
//     setPosts(res.data);
//   }
//   fetchPosts();
// }, []);
function App() {
  return (
    // <BrowserRouter>
    //   <Navbar />

    //   <Routes>
    //     <Route path="/" element={<Posts />} />
    //     <Route path="/posts/:id" element={<Comments />} />
    //     <Route path="/users" element={<Users />} />
    //     <Route path="/users/:id" element={<UserInfo />} />
    //     <Route path="/userposts/:id" element={<UserPosts />} />
    //     <Route path="/photos" element={<Photos />} />
    //   </Routes>
    // </BrowserRouter>
    <div>
      <h1>Doctor List</h1>
      <button onClick={async () => {
        try {
          const data = await getDoctors();
          console.log(data);
        }
        catch (error) {
          console.error('Error fetching doctor list:', error);
        }
      }}>Fetch Doctor List</button>
    </div>

  )
}

export default App;