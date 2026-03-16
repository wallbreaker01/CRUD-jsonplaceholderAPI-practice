import {Link} from 'react-router-dom';

function Navbar(){
    return(
        <nav style={{display: 'flex', gap: '20px'}}>
            <Link to="/">Posts</Link>
            <Link to="/users">Users</Link>
            <Link to="/photos">Photos</Link>
        </nav>
    )
}
export default Navbar;