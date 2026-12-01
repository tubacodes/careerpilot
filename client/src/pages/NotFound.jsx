import { useState } from 'react'
import { Link } from 'react-router-dom'
function NotFound(){
    return (
        <>
        <h1>404</h1>
        <p>Oops! page not found, please return back home.</p>
        <Link to="/">Home</Link>
        </>
        
    )
}
export default NotFound