import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='h-full md:h-[600px] flex flex-col  bg-blue-200 px-4 md:px-20'>
      {/* upper div  */}
      <div className='grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-60  my-2 md:my-16'>
        <div className='flex flex-col  items-start gap-2'>
          <div className='flex items-center gap-2'>
            <img loading='eager' src="Icon.svg" className='w-10 h-10' alt="img" />
            <span className='font-bold text-lg'>E-comm</span>
          </div>
          <p className='text-xs'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsam beatae necessitatibus quibusdam nulla atque aperiam, sit, cumque unde, odit aliquid sunt dolores officia.</p>
        </div>

        <div className='flex flex-col  items-start gap-2'>
          <div className='text-lg font-medium'>Follow us</div>
          <p className='text-xs' >Since the 1500s, when an unknown printer took a gallary of type and scrambled.</p>
          <div className='flex items-center gap-2'>
            <img loading='lazt' src="Fb.svg" className='w-6 h-6' alt="img" />
            <img loading='lazy' className='w-6 h-6' src="Twitter.svg" alt="img" />
          </div>
        </div>

        <div className='flex flex-col  items-start gap-2'>
          <div className='text-lg font-medium'>Contact us</div>
          <p className='text-base '>E-comm, 4578 Marmora Road, Gasgow D04 89GR.</p>
        </div>
      </div>
      {/* middle div  */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-40 my-2  md:my-8'>

        <div className='flex flex-col gap-3 items-start'>
          <div className='text-lg font-medium'>Information</div>
          <ul>
            <Link to='/about us'> <li>About us</li> </Link>
            <Link to='/information'> <li>Inforamtion</li> </Link>
            <Link to='/privacy'> <li>Privacy Policy</li> </Link>
            <Link to='/terms'> <li>Terms & Conditions</li> </Link>
          </ul>
        </div>

        <div className='flex flex-col gap-3 items-start'>
          <div className='text-lg font-medium'>Service</div>
          <ul>
            <Link to='/about us'> <li>About us</li> </Link>
            <Link to='/information'> <li>Inforamtion</li> </Link>
            <Link to='/privacy'> <li>Privacy Policy</li> </Link>
            <Link to='/terms'> <li>Terms & Conditions</li> </Link>
          </ul>
        </div>

        <div className='flex flex-col gap-3 items-start'>
          <div className='text-lg font-medium'> My Account</div>
          <ul>
            <Link to='/about us'> <li>About us</li> </Link>
            <Link to='/information'> <li>Inforamtion</li> </Link>
            <Link to='/privacy'> <li>Privacy Policy</li> </Link>
            <Link to='/terms'> <li>Terms & Conditions</li> </Link>
          </ul>
        </div>

        <div className='flex flex-col gap-3 items-start'>
          <div className='text-lg font-medium'> Our Offers</div>
          <ul>
            <Link to='/about us'> <li>About us</li> </Link>
            <Link to='/information'> <li>Inforamtion</li> </Link>
            <Link to='/privacy'> <li>Privacy Policy</li> </Link>
            <Link to='/terms'> <li>Terms & Conditions</li> </Link>
          </ul>
        </div>
      </div>
      {/* lower div  */}
      <div className='flex flex-col md:flex-row items-center justify-between border-t border-white w-full pt-2 md:pt-10 mt-2 md:mt-10' >
        <div className='text-gray-500'>
          &copy; 2018 Ecommerce theme by www.bisenbaev.com
        </div>
        <ul className='flex items-center gap-2'>
          <Link to='/westernUnion' ><li><img loading='lazy' className='w-10 h-10' src="wu.svg" alt="img" /></li></Link>
          <Link to='/master' ><li><img loading='lazy' className='w-10 h-10' src="master.png" alt="img" /></li></Link>
          <Link to='/paypal' ><li><img loading='lazy' className='w-10 h-10' src="paypal.png" alt="img" /></li></Link>
          <Link to='/visa' ><li><img loading='lazy' className='w-10 h-10' src="visa.png" alt="img" /></li></Link>
        </ul>

      </div>
    </footer>
  )
}

export default Footer
