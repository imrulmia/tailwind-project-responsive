import { NavLink } from 'react-router-dom'
// import dribbble from '../assets/fa-dribbble.png'
// import behance from '../assets/fa-behance.png'

import { FaDribbble } from "react-icons/fa6";
import { FaBehance } from "react-icons/fa6";

function Navber() {
  const navLinks = [
    { href: 'home', label: 'Home' },
    { href: 'features', label: 'Features' },
    { href: 'pricing', label: 'Pricing' },
    { href: 'blog', label: 'Blog' },
    { href: 'dribbble', icon: <FaDribbble /> },
    { href: 'behance', icon: <FaBehance /> },


  ]
  return (
    <nav >
      <div className='bg-[#A792C2]'>
        <ul className='flex justify-center space-x-5 text-[18px] font-medium pt-[40px] text-white '>
          {
            navLinks.map(link => (
              <li><NavLink to={link.href}

                className={({ isActive }) => isActive ? 'text-amber-800' : 'text-white'}
              >
                {
                  link.icon ? (<span className='block mt-2 '>{link.icon} </span>) : link.label
                }
              </NavLink>
              </li>
            ))
          }
        </ul>



      </div>
    </nav>
  )
}

export default Navber