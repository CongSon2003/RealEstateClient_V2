import React from 'react'
import { Input } from "../ui/input";
import { MdOutlineLock } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaRegUser } from "react-icons/fa";
import { Button } from '../ui/button';
import { useForm } from 'react-hook-form';

import { GoogleLogin, useGoogleLogin } from '@react-oauth/google';
// Đăng nhập bằng google = thư viện

import { z } from "zod";
// Zod là một thư viện xác thực ở phía client rất mạnh mẽ và dễ sử dụng trong các ứng dụng JavaScript và TypeScript.
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
const formSchema = z.object({
  username: z.string().min(10, {
    message: "Username must be at least 10 characters.",
  }),
  password: z.string().min(10, {
    message: "Password must be at least 10 characters.",
  }),
})
// Thành phần này <Form />là một lớp bao bọc xung quanh react-hook-formthư viện
// Xác thực biểu mẫu bằng cách sử dụng zod.
const Login = () => {
  const form = useForm({
    resolver : zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: ""
    }
  });
  const onSubmit = (data) => {
    console.log(data);
  }
  const handleSignInGoogle = useGoogleLogin({
    onSuccess: tokenResponse => console.log(tokenResponse),
  });
  return (
    <div className='col-span-3 p-[32px]'>
      <h5 className='text-base font-medium mb-1'>Xin chào bạn</h5>
      <h3 className='text-2xl text-[#2C2C2C] font-medium mb-6'>Đăng nhập để tiếp tục</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} method='POST' className='flex flex-col gap-4'>
          <FormField control={form.control} name="username" render={({ field }) => (
            <FormItem className={'relative'}>
              <FormLabel className={'text-base'}>
                <FaRegUser size={18}/>
                Tên tài khoản
              </FormLabel>
              <FormControl>
                <Input {...field} className={'px-[12px] py-[13px] h-12'} placeholder={'SĐT chính hoặc email'} type={'username'}/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}/>
          
          <FormField control={form.control} name="password" render={({ field }) => (
            <FormItem>
              <FormLabel className={'text-base'}>
                <MdOutlineLock size={20}/>
                Mật khẩu
              </FormLabel>
              <FormControl>
                <Input {...field} className={'px-[12px] py-[13px] h-12'} placeholder={'Mật khẩu'} type={'password'}/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}/>
          <Button className={'w-full mt-2 bg-[#E03C31] py-[14px] px-[16px] h-11 cursor-pointer'} type={'submit'}>Đăng nhập</Button>
        </form>
      </Form>
      <div className='w-full flex items-center justify-between mt-1'>
        <Button variant={'link'} className={'cursor-pointer text-[#E43636] p-0'}>Đăng ký tài khoản</Button>
        <Button variant={'link'} className={'cursor-pointer text-[#E43636] p-0'}>Quên mật khẩu?</Button>
      </div>
      <div className='w-full mt-4 mb-4'>
        <div className='h-[1px] w-full bg-[#e5e5e5] relative flex justify-center'>
          <span className='text-sm absolute bg-white top-[-11px] text-[#999999] w-14 text-center'>Hoặc</span>
        </div>
      </div>
      <div className='flex flex-col gap-4 w-full mt-7 max-lg:flex-row justify-between'>
        {/* <Button className={'flex cursor-pointer max-lg:w-fit h-[53px] items-center'} variant={'outline'}>
          <img src='https://img.icons8.com/?size=25&id=118497&format=png&color=000000' alt='iconFB'/>
          Đăng nhập Facebook
        </Button> */}
        <Button onClick = {() => handleSignInGoogle()} className={'flex cursor-pointer max-lg:w-fit h-[53px] items-center'} variant={'outline'}>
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
    </div>)
}

export default Login