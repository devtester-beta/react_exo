export function validateString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

export function validateProduct(item) {
  const expectedKeys = ["id", "name", "price", "category", "quantity"];
  const hasValidItems =
    typeof item === "object" &&
    item !== null &&
    !Array.isArray(item) &&
    Object.keys(item).length === expectedKeys.length &&
    expectedKeys.every((key) => Object.hasOwn(item, key)) &&
    validateNumber(item.id) &&
    validateString(item.name) &&
    validateNumber(item.price) &&
    validateString(item.category) &&
    validateNumber(item.quantity) &&
    Number.isInteger(item.quantity) &&
    Number.isInteger(item.id) &&
    item.price > 0 &&
    item.id > 0 &&
    item.quantity > 0;
  return hasValidItems;
}
