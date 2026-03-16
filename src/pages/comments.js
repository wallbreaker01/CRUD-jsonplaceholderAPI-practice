import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getPostById, getComments, getUserById } from '../api/api';

function Comments() {
    const {id} = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const postData = await getPostById(id);
                setPost(postData);

                const commentData = await getComments(id);
                setComments(commentData);

                const userData = await getUserById(postData.userId);
                setPost(prevPost => ({ ...prevPost, user: userData }));
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id])

    if (loading) return <p>Loading...</p>;
    if (!post) return <p>Post not found</p>;

    return (
        <div>
            <h1>{post.title}</h1>
            <p>Author : {post.user?.name}</p>
            <p>Email : {post.user?.email}</p>
            <p>{post.body}</p>
            <hr />
            <h3>Comments</h3>
            {
                comments.map((comment) => {
                    return (
                        <div key={comment.id} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
                            <p>Name : {comment.name}</p>
                            <p>Email : {comment.email}</p>
                            <p>Body : {comment.body}</p>
                        </div>
                    )
                })
            }
        </div>
    )
}
export default Comments;