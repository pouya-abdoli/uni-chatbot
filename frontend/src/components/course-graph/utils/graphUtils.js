export const getId = (nodeOrId) =>
  typeof nodeOrId === "object" && nodeOrId !== null
    ? String(nodeOrId.id ?? nodeOrId.code)
    : String(nodeOrId);

export const getRelationColor = (type, highlighted) => {
  if (type === "prereq") {
    return highlighted ? "#dc2626" : "#fca5a5";
  }

  if (type === "coreq") {
    return highlighted ? "#059669" : "#6ee7b7";
  }

  return "#b8c5dc";
};
