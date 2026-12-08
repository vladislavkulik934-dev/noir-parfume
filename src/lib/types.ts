export type Category = "women" | "men" | "unisex";
export type ProductStatus = "in_stock" | "out_of_stock" | "new";
export type OrderStatus = "new" | "confirmed" | "shipped" | "done" | "cancelled";

export interface Volume { ml: number; price: number }

export interface Product {
  id: string;
  name: string;
  brandRef: string;
  category: Category;
  family: string;
  volumes: Volume[];
  short: string;
  description: string;
  notes: { top: string; heart: string; base: string };
  image: string;
  status: ProductStatus;
  createdAt: string;
}

export interface OrderItem { productId: string; name: string; ml: number; price: number; qty: number; image: string }

export interface Order {
  id: string;
  number: string;
  type: "cart" | "callback";
  createdAt: string;
  name: string;
  phone: string;
  city?: string;
  branch?: string;
  payment?: "cod" | "transfer";
  comment?: string;
  wish?: string;
  items?: OrderItem[];
  total?: number;
  status: OrderStatus;
}

export interface StoreSettings {
  phone: string;
  city: string;
  address: string;
  hours: string;
  delivery: string;
  payment: string;
  requisites: string;
  adminEmail: string;
  adminPassword: string;
}

export const CATEGORY_LABELS: Record<Category, string> = { women: "Жіночі", men: "Чоловічі", unisex: "Унісекс" };
export const FAMILIES = ["Квітково-східна", "Фруктово-мускусна", "Деревна", "Цитрусова", "Амброва"];
export const STATUS_LABELS: Record<ProductStatus, string> = { in_stock: "В наявності", out_of_stock: "Немає в наявності", new: "Новинка" };
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Нове", confirmed: "Підтверджено", shipped: "Відправлено", done: "Виконано", cancelled: "Скасовано",
};

export const formatUAH = (n: number) => `${n.toLocaleString("uk-UA")} ₴`;
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
