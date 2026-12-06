import { Plus, Trash2 } from "lucide-react";

export default function StepFields({ items, onChange }) {
  const updateItem = (id, newValue) => {
    onChange(
      items.map((item) =>
        item.id === id ? { ...item, content: newValue } : item,
      ),
    );
  };

  const removeItem = (id) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const addItem = () => {
    onChange([...items, { id: crypto.randomUUID(), content: "" }]);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-stone-700">
        Các bước nấu
      </label>

      {items.map((item, index) => (
        <div key={item.id} className="flex items-start gap-2">
          <span className="mt-2 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-semibold text-green-800">
            {index + 1}
          </span>
          <textarea
            value={item.content}
            onChange={(e) => updateItem(item.id, e.target.value)}
            placeholder={`Nội dung bước ${index + 1}`}
            rows={2}
            className="min-w-0 flex-1 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
          />
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            disabled={items.length <= 1}
            aria-label={`Xóa bước ${index + 1}`}
            className="mt-2 rounded-md p-2 text-stone-400 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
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
        Thêm bước
      </button>
    </div>
  );
}
