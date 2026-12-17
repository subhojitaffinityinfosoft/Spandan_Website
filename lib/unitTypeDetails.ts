import fs from "node:fs/promises";
import path from "node:path";

export async function getUnitTypeDataFromJson() {
  const filePath = path.join(process.cwd(), "data", "unitType.json");

  const file = await fs.readFile(filePath, "utf8");

  return JSON.parse(file);
}