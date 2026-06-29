import {useState} from 'react';
import {Link} from 'react-router-dom';

export default function Navbar() {
    return(
        <nav className="flex flex-row justify-between items-center p-4 m-4 text-black bg-white w-full h-16 font-semibold border-b ">

            <div>Home button</div>

            <input 
                placeholder="Search bar" 

            />
            <div className="flex space-x-4 m-4">
                <Link to="/settings">Settings</Link>
                <Link to="/login">Login</Link>
            </div>            
        </nav>
    );

}