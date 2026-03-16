import { useState, useEffect } from "react";
import { getPosts } from "../api/api";
import { Link } from "react-router-dom";



function Posts() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const postData = await getPosts();
            setPosts(postData);
        }
        fetchData();
    }, [])

    return (
        <div>
            <h1>Posts</h1>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        {post.title}
                        <Link to={`/posts/${post.id}`}>View Details</Link>
                    </li>
                ))}
            </ul>
        </div>
    )

}
export default Posts;