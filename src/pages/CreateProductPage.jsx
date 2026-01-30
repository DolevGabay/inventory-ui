import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productApi } from "../api/productApi";


export default function CreateProductPage() {
  const [name, setName] = useState("");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [editingName, setEditingName] = useState(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    async function fetchData() {
        try {
        setError("");
        setLoading(true);
        const p = await productApi.getAllProducts();
        setProducts(p);
        } catch (e) {
        setError(e.message);
        } finally {
        setLoading(false);
        }
    }

    fetchData();
  }, []);

  const create = async () => {
    try {
      setError("");
      setSuccess("");
      if (!name.trim()) {
        return setError("Product name is required.");
      } 

      setSaving(true);
      const updated = await productApi.createProduct(name.trim());
      setProducts(updated);
      setSuccess("Saved!");
      setName("");
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (oldName) => {
    setError("");
    setSuccess("");
    setEditingName(oldName);
    setEditValue(oldName);
  };

  const cancelEdit = () => {
    setEditingName(null);
    setEditValue("");
  };

  const saveEdit = async () => {
    try {
      setError("");
      setSuccess("");
      if (!editingName) {
        return;
      } 

      const newName = editValue.trim();
      if (!newName) {
        return setError("New name is required.");
      } 

      if (newName === editingName) {
        return cancelEdit();
      } 

      setSaving(true);
      const updated = await productApi.updateProduct(editingName, newName);
      setProducts(updated);
      setSuccess("Updated!");
      cancelEdit();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (productName) => {
    try {
      setError("");
      setSuccess("");
      setSaving(true);
      const updated = await productApi.removeProduct(productName);
      setProducts(updated);
      setSuccess("Deleted!");
      if (editingName === productName) {
        cancelEdit();
      } 
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 border">
      <h2 className="text-center font-bold mb-4">Products</h2>

      {error && (
        <div className="mb-3 border border-red-300 bg-red-50 p-2 text-sm text-red-700">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-3 border border-green-300 bg-green-50 p-2 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={create} disabled={saving} className="border px-4 py-1">
          {saving ? "..." : "save"}
        </button>
      </div>

      
      <div className="border h-64 p-2 overflow-auto">
        {loading ? (
          <p>Loading...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-400 mt-24">no products</p>
        ) : (
          products.map((product) => {
            const isEditing = editingName === product.name;

            return (
              <div key={product.name} className="flex items-center gap-2 border-b py-1">
                
                <div className="flex-1">
                  {isEditing ? (
                    <input
                      className="border p-1 w-full"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit();
                        if (e.key === "Escape") cancelEdit();
                      }}
                      autoFocus
                    />
                  ) : (
                    <span>{product.name}</span>
                  )}
                </div>


                {isEditing ? (
                  <>
                    <button onClick={saveEdit} disabled={saving} className="text-xs border px-2 py-1"> ok </button>
                    <button onClick={cancelEdit} disabled={saving} className="text-xs border px-2 py-1"> cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(product.name)} disabled={saving} className="text-xs border px-2 py-1">
                      edit
                    </button>
                    <button
                      onClick={() => remove(product.name)}
                      disabled={saving}
                      className="text-xs border px-2 py-1 text-red-600"
                    >
                      delete
                    </button>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>

      <Link to="/" className="text-xs text-blue-600 underline mt-3 inline-block">
        back to inventory
      </Link>
    </div>
  );
}
