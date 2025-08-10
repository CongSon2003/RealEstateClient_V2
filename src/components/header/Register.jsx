import React from 'react'
import { Input } from "../ui/input";
import { Label } from '../ui/label';
import { MdOutlineLock } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaRegUser } from "react-icons/fa";
import { Button } from '../ui/button';
import { RiContactsLine } from "react-icons/ri";
const Register = () => {
  return (
    <div className='col-span-3 p-[32px]'>
      <h5 className='text-base font-medium mb-1'>Xin chào bạn</h5>
      <h3 className='text-2xl text-[#2C2C2C] font-medium mb-6'>Đăng ký tài khoản mới</h3>
      <form>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <div className='flex items-center gap-1'>
              < FaRegUser size={18}/>
              <Label htmlFor="name-1" className={'text-base'}>Tên tài khoản</Label>
            </div>
            <Input id="name-1" name="name" className={'px-[12px] py-[13px] h-11'} placeholder={'SĐT chính hoặc email'} type={'username'}/>
          </div>
          <div className="grid gap-2">
            <div className='flex items-center gap-1'>
              <RiContactsLine size={20}/>
              <Label htmlFor="name-1" className={'text-base'}>Tên bạn</Label>
            </div>
            <Input id="name-1" name="name" className={'px-[12px] py-[13px] h-11'} placeholder={'Họ và tên'} type={'username'}/>
          </div>
          <div className="grid gap-2">
              <div className='flex items-center gap-1'>
              <MdOutlineLock size={20}/>
              <Label htmlFor="password-1" className={'text-base font-medium'}>Mật khẩu</Label>
            </div>
            <Input id="password-1" name="password" className={'px-[12px] py-[13px] h-11'} placeholder={'Mật khẩu'} type={'password'}/>
          </div>
        </div>
        <Button className={'w-full mt-6 bg-[#E03C31] py-[14px] px-[16px] h-11 cursor-pointer'}>Đăng ký</Button>
      </form>
      <div className='w-full mt-6 mb-3'>
        <div className='h-[1px] w-full bg-[#e5e5e5] relative flex justify-center'>
          <span className='text-sm absolute bg-white top-[-11px] text-[#999999] w-14 text-center'>Hoặc</span>
        </div>
      </div>
      <div className='flex flex-col gap-4 w-full mt-7 max-lg:flex-row justify-between'>
        {/* <Button className={'flex cursor-pointer max-lg:w-fit h-[50px] items-center'} variant={'outline'}>
          <img src='https://img.icons8.com/?size=25&id=118497&format=png&color=000000' alt='iconFB'/>
          Đăng nhập Facebook
        </Button> */}
        <Button className={'flex cursor-pointer max-lg:w-fit h-[50px] items-center'} variant={'outline'}>
          <FcGoogle/>
          Đăng nhập Google
        </Button>
      </div>
      <p className='text-xs text-center text-[#999999] mt-7'>
      Bằng việc tiếp tục, bạn đồng ý với 
      <a className='text-red-400'> Điều khoản sử dụng</a>,
      <a className='text-red-400'> Chính sách bảo mật</a>,
      <a className='text-red-400'> Quy chế</a>,
      <a className='text-red-400'> Chính sách</a> của chúng tôi.
      </p>
    </div>
  )
}

export default Register