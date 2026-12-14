import { http } from "@/lib/api";

export type DeliveryOrder = {
  _id: string;
  orderNumber: string;
  items: { title: string; quantity: number; image?: string }[];
  address: {
    fullName: string;
    phone: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  total: number;
  paymentMethod: "cod" | "online";
  paymentStatus: "pending" | "paid";
  status: string;
  assignedAt?: string;
  updatedAt: string;
};

export const deliveryService = {
  getMine: async (tab: "active" | "done") => {
    const { data } = await http.get("/api/orders/delivery/mine", {
      params: { tab },
    });
    return data.orders as DeliveryOrder[];
  },
  markDelivered: async (id: string) => {
    const { data } = await http.patch(`/api/orders/delivery/${id}/delivered`);
    return data;
  },
};
