export interface Product {
  _id: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  previewImages?: string[];
  price: number;
  discountPrice?: number | null;
  tags: string[];
  fileType: string;
  fileSize: string;
  sellerId: string;
  sellerName: string;
  status: "pending" | "approved" | "rejected" | "archived";
  rejectionReason?: string;
  totalSales: number;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
}

export interface Review {
  _id: string;
  productId: string;
  productName?: string;
  buyerId: string;
  buyerName: string;
  buyerImage?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Order {
  _id: string;
  orderId: string;
  transactionId: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  items: {
    productId: string;
    productName: string;
    thumbnail: string;
    fileType: string;
    fileSize: string;
    sellerId: string;
    sellerName: string;
    quantity: number;
    regularPrice: number;
    price: number;
    commission: number;
    netEarnings: number;
  }[];
  subtotal: number;
  discount: number;
  couponCode?: string | null;
  totalAmount: number;
  paymentGateway: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}
