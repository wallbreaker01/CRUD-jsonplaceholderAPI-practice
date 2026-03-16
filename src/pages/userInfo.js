import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById } from "../api/api";

function UserInfo() {
    const {id} = useParams();
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const [posts, setPosts] = useState(null);

    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const userData = await getUserById(id);
                setUser(userData);
            } catch(e){
                console.error('Error fetching user data:', e);
            }
        }
        fetchData();
    },[])

    const seePost = () =>{
        navigate(`/userposts/${id}`);
    }

    return (
        <div>
            <h1>User Info for User ID: {id}</h1>
            {user && (
                <div>
                <p>Name: {user.name}</p>
                <p>Username: {user.username}</p>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Website: {user.website}</p>

                <h3>Address</h3>
                <p>Street: {user.address.street}</p>
                <p>Suite: {user.address.suite}</p>
                <p>City: {user.address.city}</p>
                <p>Zipcode: {user.address.zipcode}</p>
                <p>Coordinates: Lat: {user.address.geo.lat}, Lng: {user.address.geo.lng}</p>
                
                <h3>Company</h3>
                <p>Name: {user.company.name}</p>
                <p>Catch Phrase: {user.company.catchPhrase}</p>
                <p>BS: {user.company.bs}</p>
            </div>
            )}

            <button onClick={seePost}>See Posts</button> 
        </div>
    )

}
export default UserInfo;
