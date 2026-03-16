import { useEffect, useState } from "react";
import {getUsers} from '../api/api';
import { Link } from "react-router-dom";
import { getUserById } from "../api/api";

function Users(){
    const [users, setUsers] = useState([]);

    useEffect(()=>{
        const fetchData = async()=>{
            const res= await getUsers();
            setUsers(res);
        }
        fetchData();
    },[])

    return(
        <div>
            <h1>Users</h1>
            <ul>
                {
                    users.map((user)=>{
                        return(
                            <li key={user.id}>
                                {user.name} - {user.email}
                                <Link to={`/users/${user.id}`}>View Details</Link>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )

}
export default Users;