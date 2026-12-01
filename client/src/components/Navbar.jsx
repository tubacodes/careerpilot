import { useState } from 'react'
import { Link } from 'react-router-dom';

function NavBar(){
    return(
        <header>
            <h2>Career Pilot</h2>
            <Link to="/">Home</Link>
        </header>
    );
}

export default NavBar