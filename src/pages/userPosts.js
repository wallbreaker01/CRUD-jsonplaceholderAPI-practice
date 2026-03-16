import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {getPostsbyUserId} from '../api/api';
import { Link } from "react-router-dom";


function UserPosts() {
    const {id} = useParams();
    const [posts, setPosts] = useState([]);

    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const postsData = await getPostsbyUserId(id);
                setPosts(postsData);
            } catch(e){
                console.error('Error fetching posts data:', e);
            }
        }
        fetchData();
    },[])

    return(
        <div>
            <h1>User Posts</h1>
            {posts.map(post => (
                <div key={post.id}>
                    <h2>{post.title} <Link to={`/posts/${post.id}`}>View Details</Link></h2>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    )

}
export default UserPosts;