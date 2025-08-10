import React from 'react'
import { Login } from '.';
import Register from './Register';
const InputAuth = ({isLogin}) => {
  return (
    <div className='grid grid-cols-5 h-full max-lg:flex max-lg:flex-col'>
      <div className='col-span-2 bg-[#FFECEC] rounded-l-md max-lg:rounded-t-md flex flex-col justify-center relative max-lg:h-[200px]'>
        <img alt='logo' src='https://batdongsan.com.vn/sellernet/static/media/header-logo-sisu.4b76e0ce.svg' className='w-[170px] object-contain absolute top-10 left-5'/>
        <img alt='img' src={'https://batdongsan.com.vn/sellernet/static/media/cover.800e56db.png'} className='max-lg:w-[200px] max-lg:absolute max-lg:right-5 max-lg:top-[-40px]'/>
        <div className='absolute font-medium text-base left-5 bottom-10 max-lg:text-sm'>
          <p>Tìm nhà đất</p>
          <p>Batdongsan.com.vn dẫn lối</p>
        </div>
      </div>
      {isLogin === 2 && <Login/>}
      {isLogin === 3 && <Register/>}
    </div>
  )
}

export default InputAuth