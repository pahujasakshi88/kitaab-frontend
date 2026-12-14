import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deliveryService } from "@/services/delivery.service";

export const useDeliveries = (tab: "active" | "done") =>
  useQuery({
    queryKey: ["deliveries", tab],
    queryFn: () => deliveryService.getMine(tab),
    // naya order assign hone par apne aap aa jaye
    refetchInterval: tab === "active" ? 30000 : false,
  });

export const useMarkDelivered = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deliveryService.markDelivered,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["deliveries"] });
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
