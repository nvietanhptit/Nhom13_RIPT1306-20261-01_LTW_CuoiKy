import { Plus, Trash2 } from "lucide-react";

export default function IngredientFields({ items, onChange }) {
  const updateItem = (id, field, newValue) => {
    onChange(
      items.map((item) =>
        item.id === id ? { ...item, [field]: newValue } : item,
      ),
    );
  };

  const removeItem = (id) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => {
    onChange([
      ...items,
      { id: crypto.randomUUID(), name: "", quantity: "", unit: "" },
    ]);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-stone-700">
        Nguyên liệu
      </label>

      {items.map((item, index) => (
        <div
          key={item.id}
          className="flex flex-wrap items-center gap-2 sm:flex-nowrap"
        >
          <input
            value={item.name}
            onChange={(e) => updateItem(item.id, "name", e.target.value)}
            placeholder="Tên nguyên liệu"
            className="min-w-0 flex-1 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
          <input
            value={item.quantity}
            onChange={(e) => updateItem(item.id, "quantity", e.target.value)}
            placeholder="Số lượng"
            className="w-24 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
          <input
            value={item.unit}
            onChange={(e) => updateItem(item.id, "unit", e.target.value)}
            placeholder="Đơn vị"
            className="w-24 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            disabled={items.length <= 1}
            aria-label={`Xóa nguyên liệu ${index + 1}`}
            className="rounded-md p-2 text-stone-400 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="flex items-center gap-1 text-sm font-medium text-green-700 hover:underline"
      >
        <Plus size={16} aria-hidden="true" />
        Thêm nguyên liệu
      </button>
    </div>
  );
}
