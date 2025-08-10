import { ListMenuOfForRent, ListMenuOfForSale, ListMenuOfProject } from "@/lib/contant";
import pathRoutes from "@/lib/pathRoutes";

export const navigation = [
  {
    id : 1,
    name: "Nhà đất bán",
    pathname: pathRoutes.publics.forSale,
    isMenu: true,
    children: ListMenuOfForSale
  },
  {
    id : 2,
    name: "Nhà đất cho thuê",
    pathname: pathRoutes.publics.forRent,
    isMenu: true,
    children: ListMenuOfForRent
  },
  {
    id : 3,
    name: "Dự án",
    pathname: pathRoutes.publics.project,
    isMenu: true,
    children: ListMenuOfProject
  },
  {
    id : 4,
    name: "Tin tức",
    pathname: pathRoutes.publics.news,
    isMenu: false,
  },
  {
    id : 5,
    name: "Wiki BĐS",
    pathname: pathRoutes.publics.wiki,
    isMenu: false,
  }
]