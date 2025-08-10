import slugify from "slugify";

export const ListMenuOfForSale = [
  "Bán căn hộ chung cư",
  "Bán chung cư mini",
  "Bán căn hộ dịch vụ",
  "Bán nhà riêng",
  "Bán nhà biệt thự, liền kề",
  "Bán nhà mặt phố",
  "Bán nhà phố thương mại",
  "Bán đất liền dự án",
  "Bán đất",
  "Bán trang trại",
  "Bán kho, nhà xưởng",
  "Bán loại bất động sản khác",
].map((item) => ({
  name: item,
  path: slugify(item, {
    lower: true,
    locale: "vi",
    trim: true,
    replacement: "-",
    strict: false,
  }),
}));

export const ListMenuOfForRent = [
  "Cho thuê căn hộ chung cư",
  "Cho thuê chung cư mini",
  "Cho thuê căn hộ dịch vụ",
  "Cho thuê nhà riêng",
  "Cho thuê nhà biệt thự, liền kề",
  "Cho thuê nhà mặt phố",
  "Cho thuê nhà phố thương mại",
  "Cho thuê nhà trọ, phòng trọ",
  "Cho thuê đất liền dự án",
  "Cho thuê văn phòng",
  "Cho thuê kho, nhà xưởng",
  "Cho thuê loại bất động sản khác", 
].map((item) => ({
  name: item,
  path: slugify(item, {
    lower: true,
    locale: "vi",
    trim: true,
    replacement: "-",
    strict: false,
  }),
}));

export const ListMenuOfProject = [
  "Căn hộ chung cư",
  "Cao ốc văn phòng",
  "Trung tâm thương mại",
  "Khu đô thị mới",
  "Khu nghỉ dưỡng sinh thái",
  "Khu dân cư",
  "Khu phức hợp",
  "Nhà ở xã hội",
  "Khu công nghiệp",
  "Biệt thự liền kề",
  "Nhà mặt phố",
  "Dự án khác",
].map((item) => ({
  name: item,
  path: slugify(item, {
    lower: true,
    locale: "vi",
    trim: true,
    replacement: "-",
    strict: false,
  }),
}));