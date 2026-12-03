import { ProductType } from "@/api/types/product.type";

export interface cartData{
    cartOwner: string;
    cartAt: string;
    products: CartProduct[];
    totalCartPrice: number;
    updatedAt: string;
    __v: number;
    _id: string;

}

export interface CartProduct{
count: number;
price: number;
_id: string;
product: ProductType;

}