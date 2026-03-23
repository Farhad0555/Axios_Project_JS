import React from 'react';
import { Link } from "react-router-dom";
import { Activity ,CloudDrizzle } from 'lucide-react';

const navLinks = [
  { id: 1, label: "Home", url: "/" },
  { id: 2, label: "About", url: "/about" },
  { id: 3, label: "Services", url: "/services" },
  { id: 4, label: "Portfolio", url: "/portfolio" },
  { id: 5, label: "Contact", url: "/contact" },
];

const ManualNav = () => {
  return (
    <div>
      <ul className='flex justify-center space-x-1 '>
        {navLinks.map((link) => (
          <li key={link.id} className='btn'>
            <Activity/> <Link to={link.url}>{link.label} </Link> <CloudDrizzle />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManualNav;