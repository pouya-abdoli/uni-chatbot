export const getId = (nodeOrId) =>
  typeof nodeOrId === "object" && nodeOrId !== null
    ? String(nodeOrId.id ?? nodeOrId.code)
    : String(nodeOrId);

export const getRelationColor = (type, highlighted) => {
  if (type === "prereq") return highlighted ? "#1764d5" : "#8bb2f4";
  if (type === "coreq") return highlighted ? "#8b5cf6" : "#c4b0f5";
  return "#b8c5dc";
};
