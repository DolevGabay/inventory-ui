import { request } from "./request";

export const inventoryApi = {
  getInventory: () => request("/inventory"),

  saveInventory: (items) =>
    request("/inventory", {
      method: "POST",
      body: JSON.stringify(items)
    }),

  resetInventory: () =>
    request("/inventory/reset", {
      method: "POST"
    }),
};
