import { useEffect, useMemo, useState } from "react";
import { productApi } from "../api/productApi";
import { inventoryApi } from "../api/inventoryApi";
import { Link } from "react-router-dom";

export default function InventoryPage() {
  const [products, setProducts] = useState([]);
  const [inventory, setInventory] = useState([]);

  const [selectedName, setSelectedName] = useState("");
  const [quantity, setQuantity] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
      setError("");
      setLoading(true);
      const [products, inventory] = await Promise.all([
          productApi.getAllProducts(),
          inventoryApi.getInventory()
      ]);

      setProducts(products);
      setInventory(inventory);
      setSelectedName(products?.[0]?.name ?? "");
      } catch (e) {
      setError(e.message);
      } finally {
      setLoading(false);
      }
  }

    fetchData();
    }, []);

  const productNames = useMemo(() => products.map((product) => product.name), [products]);

  const addItem = () => {
    setError("");

    if (!selectedName) {
      return setError("Please select a product.");
    } 

    if (quantity === "" || Number(quantity) < 0) {
      return setError("Quantity must be 0 or more.");
    } 

    const selectedQuantity = Number(quantity);
    const exists = inventory.find((i) => i.name === selectedName);
    if (exists) {
      setInventory(
        inventory.map((item) => (item.name === selectedName ? { ...item, quantity: selectedQuantity } : item))
      );
    } else {
      setInventory([...inventory, { name: selectedName, quantity: selectedQuantity }]);
    }

    setQuantity("");
  };

  const removeItem = (name) => {
    setInventory(inventory.filter((item) => item.name !== name));
  };

  const save = async () => {
    try {
      setError("");
      setSaving(true);
      const newInventory = await inventoryApi.saveInventory(inventory);
      setInventory(newInventory);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    try {
      setError("");
      setSaving(true);
      const empty = await inventoryApi.resetInventory();
      setInventory(empty);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-md mx-auto bg-white p-6 border">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 border">
        <h2 className="text-center font-bold mb-4">Inventory</h2>

        {error && (
        <div className="bg-red-50 p-2 text-sm">
            {error}
        </div>
        )}

        <div className="flex gap-2">
        <div className="flex-1">
            <select
            className="border p-2 w-full"
            value={selectedName}
            onChange={(e) => setSelectedName(e.target.value)}
            >
            {productNames.map((name) => (
                <option key={name} value={name}>
                {name}
                </option>
            ))}
            </select>
        </div>

        <input
            className="border p-2 w-28"
            type="number"
            placeholder="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
        />

        <button onClick={addItem} className="border px-3 font-bold">
            +
        </button>
        </div>

        <Link
        to="/products/new"
        className="text-xs text-blue-600 underline mb-4 inline-block"
        >
        new product
        </Link>

        <div className="border h-56 p-2 mb-4 overflow-auto">
        {inventory.length === 0 ? (
            <p className="text-center text-gray-400 mt-20">items</p>
        ) : (
            inventory.map((item) => (
            <div key={item.name} className="flex justify-between items-center border-b py-1">
                <span> {item.name} — {item.quantity} </span>
                <button onClick={() => removeItem(item.name)} className="text-red-600"> ✕ </button>
            </div>
            ))
        )}
        </div>

        <div className="flex justify-end gap-2">
        <button onClick={reset} disabled={saving} className="border px-4 py-1">
            reset
        </button>
        <button onClick={save} disabled={saving} className="border px-4 py-1">
            {saving ? "saving..." : "save"}
        </button>
        </div>
    </div>
    );
}