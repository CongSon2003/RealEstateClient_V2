import React, { Fragment } from "react";
import { IoMdHeartEmpty } from "react-icons/io";
import { Label } from "@/components/ui/label"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  // navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Link } from "react-router-dom";
import { navigation } from "./navigation";
import { Button } from "../ui/button";
import useStore from "@/zustand/useStore";
import Login from "./Login";
import Register from "./Register";
import { InputAuth } from ".";
const Header = () => {
  const setShowLogin = useStore((state) => state.setShowLogin);
  // const [isToggleALogin, setIsToggleLogin] = useState(1);
  console.log(setShowLogin(false));
  return (
    <div className="px-[15px] py-[17px] h-[96px] bg-white shadow-md grid grid-cols-5">
      <div className="col-span-3 flex items-center gap-5">
        <Link to={'/'}>
          <img
            alt="logo"
            src="https://staticfile.batdongsan.com.vn/images/logo/standard/red/logo.png"
            className="h-[48px] w-[160px]"
          />
        </Link>
        {/* <span>{setShowLogin}</span> */}
        <NavigationMenu viewport={false}>
          <NavigationMenuList>
            {navigation.map((item) => (
              <NavigationMenuItem key={item.id}>
                {item.isMenu ? (
                  <Fragment>
                    <NavigationMenuTrigger className={'cursor-pointer'}>{item.name}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="md:w-[400px] lg:w-[250px]">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <NavigationMenuLink asChild>
                              <Link to={`/${child.path}`}>{child.name}</Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </Fragment>
                ) : (
                  <NavigationMenuLink asChild>
                    <Link to={item.pathname} className="font-medium">
                      {item.name}
                    </Link>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <div className="col-span-2 flex items-center justify-end">
        <ul className="flex items-center gap-4 text-sm">
          <li className="text-center text-[14px]">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className={'border-none shadow-none cursor-pointer focus-visible:border-red-200'}>Tải ứng dụng</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <img alt="QR" className="" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyOSAyOSIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMCAwaDI5djI5SDB6Ii8+PHBhdGggc3Ryb2tlPSIjMDAwMDAwIiBkPSJNMCAwLjVoN200IDBoMW0yIDBoMW0xIDBoNW0xIDBoN00wIDEuNWgxbTUgMGgxbTIgMGgybTEgMGgxbTEgMGgybTYgMGgxbTUgMGgxTTAgMi41aDFtMSAwaDNtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDFtMSAwaDNtMSAwaDNtMSAwaDFtMSAwaDNtMSAwaDFNMCAzLjVoMW0xIDBoM20xIDBoMW0xIDBoMW00IDBoNW0xIDBoMW0yIDBoMW0xIDBoM20xIDBoMU0wIDQuNWgxbTEgMGgzbTEgMGgxbTEgMGgxbTEgMGgzbTMgMGg0bTIgMGgxbTEgMGgzbTEgMGgxTTAgNS41aDFtNSAwaDFtMSAwaDVtMSAwaDJtMiAwaDFtMSAwaDFtMSAwaDFtNSAwaDFNMCA2LjVoN20xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoMW0xIDBoN004IDcuNWg1bTYgMGgyTTAgOC41aDFtMSAwaDVtNCAwaDNtMyAwaDFtMSAwaDFtMiAwaDVNMCA5LjVoMW0zIDBoMW0yIDBoMm0xIDBoMW0zIDBoMW0xIDBoOW0zIDBoMU0xIDEwLjVoMW0zIDBoMm0xIDBoMm0xIDBoMW0yIDBoNG0yIDBoMW0xIDBoMW0xIDBoMU0wIDExLjVoMW02IDBoMW00IDBoMW0xIDBoMm0yIDBoM20xIDBoNG0xIDBoMU00IDEyLjVoMW0xIDBoMW0xIDBoMW0xIDBoNG0xIDBoM203IDBoMk0wIDEzLjVoMW0xIDBoMm00IDBoNG0yIDBoMW0yIDBoOG0zIDBoMU0wIDE0LjVoMm0xIDBoMW0yIDBoMW0zIDBoMm0zIDBoNG0zIDBoMW0xIDBoM00zIDE1LjVoMW0zIDBoMW00IDBoMW0xIDBoM20yIDBoNm0yIDBoMU0wIDE2LjVoNG0xIDBoM20yIDBoMW0yIDBoMm0xIDBoNG0zIDBoMW0xIDBoMk0wIDE3LjVoMW0yIDBoM20xIDBoMW0xIDBoNG0xIDBoMW0yIDBoMW0xIDBoMW0xIDBoNG0xIDBoMW0xIDBoMU0wIDE4LjVoMW0yIDBoMW0yIDBoMW0yIDBoM20yIDBoMm0xIDBoMW01IDBoMm0xIDBoMU0wIDE5LjVoMW0xIDBoNG0xIDBoMW0xIDBoMm00IDBoMm0yIDBoMm0xIDBoMW0xIDBoMW0yIDBoMU0wIDIwLjVoMW0xIDBoMW0yIDBoNG02IDBoM20xIDBoNm0xIDBoM004IDIxLjVoM20xIDBoMm0yIDBoMW0xIDBoMW0xIDBoMW0zIDBoNU0wIDIyLjVoN200IDBoNm0xIDBoM20xIDBoMW0xIDBoM00wIDIzLjVoMW01IDBoMW0xIDBoNG0xIDBoMW0yIDBoMW0yIDBoMm0zIDBoMU0wIDI0LjVoMW0xIDBoM20xIDBoMW0xIDBoMW0yIDBoMm0xIDBoMW0xIDBoMm0yIDBoNW0xIDBoM00wIDI1LjVoMW0xIDBoM20xIDBoMW0xIDBoNG0zIDBoMm0xIDBoMm01IDBoNE0wIDI2LjVoMW0xIDBoM20xIDBoMW0xIDBoMW0xIDBoMm0xIDBoMW0xIDBoMW02IDBoNk0wIDI3LjVoMW01IDBoMW02IDBoMW00IDBoMW0xIDBoMm0zIDBoMW0xIDBoMU0wIDI4LjVoN20xIDBoMm0xIDBoMW0xIDBoMW0zIDBoMW0xIDBoMW0yIDBoMW0xIDBoMW0xIDBoMSIvPjwvc3ZnPgo="/>
                </DropdownMenuItem>
                <DropdownMenuItem className={'flex items-center justify-between w-full'}>
                  <Link>
                    <img alt="appStore" src="https://staticfile.batdongsan.com.vn/images/app/app-store.png" className="w-16"/>
                  </Link>
                  <Link>
                    <img alt="appStore" src="https://staticfile.batdongsan.com.vn/images/app/g-play.png" className="w-16"/>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
          <li className="text-center text-[14px] font-medium">
            <IoMdHeartEmpty size={24} className="cursor-pointer"/>
          </li>
          <li className="flex text-[14px] items-center">
            <Dialog>
              <DialogTrigger asChild>
                <Button className={'cursor-pointer border-none shadow-none'} variant={'outline'}>Đăng nhập</Button>
              </DialogTrigger>
              <DialogContent className={'lg:max-w-3xl p-0 bottom-0 top-0 translate-y-0'}>
                <DialogHeader>
                  <DialogTitle className={'hidden'}></DialogTitle>
                  <InputAuth isLogin={2}/>
                </DialogHeader>
              </DialogContent>
            </Dialog>
            <span className="w-[1px] bg-[#e5e5e5] h-[18px]"></span>
            <Dialog >
              <DialogTrigger asChild>
                <Button className={'cursor-pointer border-none shadow-none'} variant={'outline'}>Đăng ký</Button>
              </DialogTrigger>
              <DialogContent className={'lg:max-w-3xl p-0 bottom-0 top-0 translate-y-0'}>
                <DialogHeader>
                  <DialogTitle className={'hidden'}></DialogTitle>
                  <InputAuth isLogin={3}/>
                </DialogHeader>
              </DialogContent>
              </Dialog>
          </li>
          <li className="text-center">
            <Button className={'bg-[#e03c32] cursor-pointer'}>Đăng tin</Button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
