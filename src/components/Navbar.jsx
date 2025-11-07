import React, { useState } from 'react'
import { FaHospitalSymbol } from "react-icons/fa";
import { LuSquareMenu } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

const Navbar = () => {

    const [visible, setVisible] = useState(false);

  return (
    <div className='flex items-center justify-between p-4 '>

        <div className='flex items-center justify-between gap-2 text-center p-2'>

            <FaHospitalSymbol  className='h-5 w-5 text-blue-600 items-center' />
            <h1 className='text-green-600'>AllSoapsClinic </h1>

        </div>

        <ul className='hidden sm:flex items-center gap-2 text-blue-600'>

            <NavLink to='/' className='flex flex-col gap-1 items-center'>
                <p className=''>Home</p>
            </NavLink>


             <NavLink to='/about' className='flex flex-col gap-1 items-center'>
                <p className=''>About</p>
            </NavLink>


             <NavLink to='/services' className='flex flex-col gap-1 items-center'>
                <p className=''>Services</p>
            </NavLink> 


             <NavLink to='/doctors' className='flex flex-col gap-1 items-center'>
                <p className=''>Doctors</p>
            </NavLink>

                <NavLink to='/contact' className='flex flex-col gap-1 items-center'>
                <p className=''>Contact</p>
            </NavLink>

        </ul>

        <div className='flex justify-between items-center gap-2'>

         <button className='text-white bg-blue-500 text-sm rounded px-6 py-1 z-50'>Login</button>
          <LuSquareMenu onClick={()=>setVisible(true)} className='text-2xl sm:hidden bg ' />
        </div> 

        <div className={`absolute top-0 right-0 bottom-0 transition-all overflow-hidden bg-white ${visible ? 'w-full' : 'w-0'}`}>

            <div className='flex flex-col text-black'>

                <div onClick={()=>setVisible(false)} className='flex items-center gap-1 p-3'>
                 
                 <FaArrowRight className='h-4 rotate-180' />
                 <p>Back</p>
                </div>

                <NavLink to='/' className='py-2 pl-6 border' onClick={()=>setVisible(false)}>Home</NavLink>
                
                <NavLink to='/about' className='py-2 pl-6 border' onClick={()=>setVisible(false)}>About</NavLink>
  
                <NavLink to='/services' className='py-2 pl-6 border' onClick={()=>setVisible(false)}>Services</NavLink>

                <NavLink to='/doctors' className='py-2 pl-6 border' onClick={()=>setVisible(false)}>Doctors</NavLink>

                <NavLink to='/contact' className='py-2 pl-6 border' onClick={()=>setVisible(false)}>Contact</NavLink>





            </div>

        </div>

      

    </div>
  )
}

export default Navbar