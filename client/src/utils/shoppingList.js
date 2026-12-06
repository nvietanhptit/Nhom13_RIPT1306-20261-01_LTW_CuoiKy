const normalize = (text = "") => text.trim().toLowerCase();

export const buildShoppingList = (items) => {
  const grouped = items
    .flatMap((item) => item.recipe?.ingredients || [])
    .reduce((map, ingredient) => {
      const unit = (ingredient.unit || "").trim();
      const key = `${normalize(ingredient.name)}|${normalize(unit)}`;
      const quantity = Number(ingredient.quantity);
      const isNumber = Number.isFinite(quantity);
      const current = map[key] || {
        key,
        name: ingredient.name.trim(),
        unit,
        total: 0,
        hasTextQuantity: false,
      };

      return {
        ...map,
        [key]: {
          ...current,
          total: isNumber ? current.total + quantity : current.total,
          hasTextQuantity: current.hasTextQuantity || !isNumber,
        },
      };
    }, {});

  return Object.values(grouped).sort((a, b) =>
    a.name.localeCompare(b.name, "vi"),
  );
};

export const formatQuantity = ({ total, unit, hasTextQuantity }) => {
  const parts = [];
  if (total > 0) parts.push(`${Math.round(total * 100) / 100} ${unit}`.trim());
  if (hasTextQuantity) parts.push("một ít");
  return parts.join(" + ");
};
