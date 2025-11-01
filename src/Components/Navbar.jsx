import { Github, Globe, Instagram, Menu, MessageCircle, Phone, ShieldUser } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'


export default function Navbar() {

    const [open, setOpen] = useState(false);
    const isOpen = () => {
        setOpen(!open);
    };

    return (
        <nav className='w-full text-(--text)'>
            <div className='side flex justify-between'>
                <div className='flex justify-center items-center bg-white p-3 rounded-3xl mt-2 shadow-lg'>
                    <NavLink to="/Admin"><ShieldUser /></NavLink>
                </div>

                <ul className='flex gap-10 justify-center items-center bg-white px-8 rounded-3xl mt-2 shadow-lg'>
                    <li><NavLink to="/">Work</NavLink></li>
                    <li><NavLink to="/About">About</NavLink></li>
                </ul>

                <div className='flex justify-center items-center bg-white p-3 rounded-3xl mt-2 shadow-lg'>
                    <Menu onClick={isOpen} />
                </div>
            </div>
            {
                open && 
                <div className='flex justify-center items-center h-screen '>
                    <ul className='bg-white p-10 rounded-4xl flex flex-col gap-4'>
                        <li className='flex items-center gap-2'><Globe />Behance</li>
                        <li className='flex items-center gap-2'><Github />Github</li>
                        <li className='flex items-center gap-2'><Instagram />Instagram</li>
                        <li className='flex items-center gap-2'><MessageCircle />Telegram</li>
                        <li className='flex items-center gap-2'><Phone />Phone</li>
                    </ul>
                </div>
            }
        </nav>
    )
}
