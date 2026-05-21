import { DashboardLayout } from "../layout/DashboardLayout";
import { useMutation, useQuery } from "@tanstack/react-query";
import { cancelOrder, getPendingOrder, MarkOrderDelivered } from "../service";
import { Button } from "../../../components/ui/Button";
import type { Order } from "../type";
import { toast } from "sonner";
import { Modal } from "../../../components/ui/modal";
import { useState } from "react";
import { formatDate } from "../../../utils/formatDateTime";
import CardDetailsSkeleton from "../components/CardDetailsSkeleton";

export const Orders = () => {
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [deliveredModalOpen, setDeliveredModalOpen] = useState(false);
  const [id, setId] = useState<number>(0);

  const { data, isLoading, refetch } = useQuery<Order[]>({
    queryKey: ["getPendingOrder"],
    queryFn: getPendingOrder,
    staleTime: 0,
  });

  const { mutate: cancelOrderMutate } = useMutation({
    mutationFn: cancelOrder,
    onSuccess: () => {
      toast.success("Order canceled successfully");
      refetch();
    },
    onError: () => {
      toast.error("Failed to cancel order");
    },
  });

  const { mutate: markDeliveredMutate } = useMutation({
    mutationFn: MarkOrderDelivered,
    onSuccess: () => {
      toast.success("Order marked as delivered");
      refetch();
    },
    onError: () => {
      toast.error("Failed to mark order as delivered");
    },
  });

  const deliveredOrder = (id: number) => {
    setId(id);
    setDeliveredModalOpen(!deliveredModalOpen);
  };
  const cancelOrderStatus = (id: number) => {
    setCancelModalOpen(!cancelModalOpen);
    setId(id);
  };

  const handleCancle = () => {
    cancelOrderMutate(id);
    setCancelModalOpen(false);
  };
  const handleMarkDelivered = () => {
    markDeliveredMutate(id);
    setDeliveredModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="flex items-center gap-x-10">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-secondary">
            Pending Orders
          </h1>
          <div className="flex items-center gap-x-2">
            <p className="text-gray-500">Orders that have been Placed:</p>
            <p className="text-gray-400 font-medium">
              {data?.length ?? 0} Failed
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <CardDetailsSkeleton key={i} />
          ))
        ) : data && data.length > 0 ? (
          data.map((order) => {
            const o = order.orders;

            return (
              <div
                key={o.id}
                className="group relative w-full bg-white border border-gray-200 rounded-3xl overflow-hidden flex flex-col"
              >
                {o.promotion?.toLowerCase().includes("promo") && (
                  <div className="absolute top-5 right-5 z-10">
                    <span className="inline-flex items-center gap-1 bg-yellow-500 text-white border px-3 py-1 rounded-full font-semibold">
                      Promo Order
                    </span>
                  </div>
                )}

                <div className="p-3">
                  <div className="flex items-center justify-center text-center">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 tracking-tight">
                        #{o.orderId}
                      </h2>
                      <p className="text-gray-500 mt-1">
                        Placed on {formatDate(o.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-3">
                    <div className="flex items-center gap-2 p-1">
                      <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-lg">
                        {o.name?.charAt(0)?.toUpperCase() || "C"}
                      </div>

                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{o.name}</p>
                        <p className="text-gray-500">{o.phoneNumber}</p>
                      </div>
                    </div>

                    <div className="bg-white text-secondary px-4 rounded-2xl">
                      <p className="text-xs font-medium uppercase tracking-wide">
                        Total Amount
                      </p>
                      <p className="text-lg font-bold">
                        Ghc{Number(o.amount).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 grid grid-cols-1 xl:grid-cols-2 gap-5">
                  <div className="bg-gray-50 rounded-2xl p-3 border border-gray-100">
                    <h3 className="font-semibold text-secondary mb-2 uppercase tracking-wide">
                      Delivery Details
                    </h3>

                    <div className="space-y-2 text-[15px]">
                      <div className="flex justify-between gap-4">
                        <span className="text-secondary">Delivery Type</span>
                        <span className="font-semibold text-secondary/70 text-right">
                          {o.deliveryType === "Dispatch Rider"
                            ? "Dispatch"
                            : o.deliveryType === "Pick Up"
                              ? "Pick Up"
                              : "—"}
                        </span>
                      </div>

                      <div className="flex justify-between gap-4">
                        <span className="text-secondary">Location</span>
                        <span className="font-medium text-secondary/70 text-right max-w-55">
                          {o.location || "No location provided"}
                        </span>
                      </div>

                      <div className="flex justify-between gap-4">
                        <span className="text-secondary">Note</span>
                        <span className="font-medium text-secondary/70 text-right max-w-55">
                          {o.note || "No special instructions"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-3 border border-gray-100">
                    <h3 className="font-semibold text-secondary mb-2 uppercase tracking-wide">
                      Payment Summary
                    </h3>

                    <div className="space-y-2 text-[15px]">
                      <div className="flex justify-between">
                        <span className="text-secondary">Delivery Fee</span>
                        <span className="font-semibold text-secondary/70">
                          Ghc{Number(o.deliveryFee).toFixed(2)}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-secondary">Food Cost</span>
                        <span className="font-semibold text-secondary/70">
                          Ghc{Number(o.priceOfFood).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 mt-3">
                  <h3 className="font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                    Order Items ({order.orderItems?.length || 0})
                  </h3>

                  <div className="space-y-2">
                    {order.orderItems?.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-2 rounded-2xl bg-gray-50 border border-transparent"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">
                            {item.foodName}
                          </p>
                          <p className="text-[15px] text-gray-500 mt-1">
                            {item.quantity} × Ghc{item.unitPrice}
                          </p>
                        </div>

                        <span className="font-medium text-gray-900">
                          Ghc{Number(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 p-6 border-t border-gray-100 bg-gray-50">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button
                      text="Mark as Delivered"
                      Stlye="w-full bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-2xl font-semibold"
                      action={() => deliveredOrder(o.id)}
                    />

                    <Button
                      text="Cancel Order"
                      Stlye="w-full bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-2xl font-semibold"
                      action={() => cancelOrderStatus(o.id)}
                    />
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-400 text-center col-span-full">
            No orders available.
          </p>
        )}
      </div>

      <Modal
        title="Confirm Order Cancellation"
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        size="md"
      >
        <p className="mb-4">Are you sure you want to cancel this order?</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setCancelModalOpen(false)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            No, Keep Order
          </button>
          <button
            onClick={handleCancle}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Yes, Cancel
          </button>
        </div>
      </Modal>

      <Modal
        title="Confirm Delivery"
        isOpen={deliveredModalOpen}
        onClose={() => setDeliveredModalOpen(false)}
      >
        <p className="mb-4">
          Are you sure you want to mark this order as delivered?
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setDeliveredModalOpen(false)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            No, Keep Pending
          </button>
          <button
            onClick={handleMarkDelivered}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Completed
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
