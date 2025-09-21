export const STATUS = {
  PENDING: "pending", // order received but not processed
  IN_PROGRESS: "in_progress", // being prepared
  READY: "ready", // ready for delivery/pickup
  DELIVERED: "delivered", // delivered to customer
  CANCELLED: "cancelled", // cancelled by user or restaurant
  REJECTED: "rejected", // rejected by restaurant
};
