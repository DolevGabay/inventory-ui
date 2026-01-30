import { request } from "./request";

export const productApi = {
  getAllProducts: () => request("/product/all"),

  createProduct: (name) =>
    request("/product", {
      method: "PUT",
      body: JSON.stringify({ name })
    }),

  updateProduct: (oldName, newName) =>
    request("/product", {
      method: "PATCH",
      body: JSON.stringify({ oldName, newName })
    }),

  removeProduct: (name) =>
    request(`/product?name=${encodeURIComponent(name)}`, {
      method: "DELETE"
    }),
};
