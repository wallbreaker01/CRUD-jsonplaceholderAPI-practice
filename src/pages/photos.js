import { useState, useEffect } from "react";
import { getPhotos } from "../api/api";

function Photos(){
    const [photos,setPhotos] = useState([]);

    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const data = await getPhotos();
                setPhotos(data);
            } catch(e){
                console.error('Error fetching photos data:', e);
            }
        }
        fetchData();
    },[])

    return(
        <div>
            <h1>Photos</h1>
            {photos.slice(0, 10).map(photo => (
                <div key={photo.id}>
                    <h2>{photo.title}</h2>
                    <img src={photo.url} alt={photo.title} />
                </div>
            ))}
        </div>
    )
}
export default Photos;