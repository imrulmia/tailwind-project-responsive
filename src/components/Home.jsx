import React from 'react'
import photo from '../assets/Image.png'
import pik1 from '../assets/Mask.png'
import pik2 from '../assets/Mask2.png'
import pik3 from '../assets/Mask3.png'
import pik4 from '../assets/Mask4.png'

import icon1 from '../assets/u2.png'
import icon2 from '../assets/Userpic.png'
import icon3 from '../assets/uuu.png'
import icon4 from '../assets/uuuu.png'


import { FaTwitter } from "react-icons/fa";
import { RiFacebookFill } from "react-icons/ri";
import { IoLogoGoogleplus } from "react-icons/io";


function Home() {

  const items = [
    { img: pik1, title: 'UI kit', subtitle: 'Mozart Project' },
    { img: pik2, title: 'UI kit', subtitle: 'Mozart Project' },
    { img: pik3, title: 'UI kit', subtitle: 'Mozart Project' },
    { img: pik4, title: 'UI kit', subtitle: 'Mozart Project' },
  ]

  const items2 = [
    { img: icon1, title: 'Get a fully retina ready site when you build with Startup Framework. Websites look sharper and more gorgeous on devices with retina display support', subtitle: 'Rayhan Curran' },
    { img: icon2, title: 'Get a fully retina ready site when you build with Startup Framework. Websites look sharper and more gorgeous on devices with retina display support', subtitle: 'Rayhan Curran' },
    { img: icon3, title: 'Get a fully retina ready site when you build with Startup Framework. Websites look sharper and more gorgeous on devices with retina display support', subtitle: 'Rayhan Curran' },
    { img: icon4, title: 'Get a fully retina ready site when you build with Startup Framework. Websites look sharper and more gorgeous on devices with retina display support', subtitle: 'Rayhan Curran' },

  ]

  return (
    <div>

      <div style={{
        backgroundImage: `url(${photo})` }} className=''>

        <div className="bg-[#2F1893]/40 h-screen flex flex-col">


          <div className='flex-1 flex  justify-center items-center'>
            <div className='xl:max-w-[736px] max-w-[600px] text-center px-2'>
              <p className='text-2xl text-white font-bold'>Startup 3</p>
              <h1 className='font-bold text-4xl xl:text-7xl text-white my-7'>Forget About Code</h1>
              <p className='text-xl '>Startup Framework gives you complete freedom over your creative process — you don’t have to think about any technical aspects. There are no limits and absolutely no coding. </p>
              <button className='py-4 px-9 transition-all bg-[#482BE7] hover:bg-[#2f14c6] text-[#ffffff] cursor-pointer  rounded-full mt-[47px]'>Create an Account</button>
            </div>
          </div>

        </div>



      </div>


      {/* card section code start here */}


      <section className='bg-[#2F1893] text-white'>
        <div className='md:mx-[200px] mx-4'>
          <div className='flex justify-between pt-15'>
            <h2 className='font-bold text-3xl '>Last works</h2>
            <button className='px-5 py-3 border border-white cursor-pointer transition-all hover:border-none hover:bg-black rounded-full'>View all Works</button>
          </div>
          <div className='grid md:grid-cols-2 gap-8  container py-8'>
            {
              items.map(singleItem => (
                <div className='cursor-pointer border-[#2F1893] hover:border-2 border-white mx-auto rounded-xl shadow-2xl'>
                  <img src={singleItem.img} alt="" />
                  <div className='text-center py-4 text-xl'>
                    <h5>UI kit</h5>
                    <p>Mozart Project</p>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </section>


      <section className='bg-[#1E0E62] text-white'>
        <div className='md:mx-[215px] mx-4 pb-15'>
          <h3 className='text-3xl font-semibold py-15'>Our Happy Clients</h3>

          <div className='grid xl:grid-cols-2 gap-5'>
            {
              items2.map((item) => (
                <div className='flex p-5 border-2 rounded-[6px] border-white/35 hover:border-white transition-all cursor-pointer gap-5'>
                  <div>
                    <img className='w-full mt-2' src={item.img} alt="" />
                  </div>
                  <div className='flex flex-col justify-between gap-4 text-sm'>
                    <h2>{item.title}</h2>
                    <p>{item.subtitle}</p>
                  </div>
                </div>

              ))
            }
          </div>
        </div>
      </section>

      <section className='bg-[#2F1893]'>
        <div className='md:mx-[117px] mx-4 py-[48px] text-white'>
          <div className='md:flex justify-between'>
            <h4 className='text-center md:text-start pb-3 md:pb-0'>Startup 3</h4>
            <div className='flex justify-center items-center gap-4 cursor-pointer'>
              <a>Privacy Policy</a>
              <a>Terms</a>
              <FaTwitter />
              <RiFacebookFill />
              <IoLogoGoogleplus />
            </div>
          </div>
          <hr className='my-10 text-white/20' />
          <div className='md:flex justify-between '>
            <div className='md:flex grid grid-cols-3 gap-3 mx-auto justify-center items-center  md:gap-4'>
              <a>Tour</a>
              <a>Features</a>
              <a href="">Pricing Plans</a>
              <a href="">Our Works</a>
              <a href="">Brands</a>
              <a href="">Contacts</a>
            </div>
            <div>
              <p className='text-center md:text-start pt-4 md:pt-0'>© 2017 Designmodo. All rights reserved.</p>
            </div>
          </div>
        </div>
      </section>
    </div>



  )
}

export default Home