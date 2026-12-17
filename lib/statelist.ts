import fs from "node:fs/promises";
import path from "node:path";

export async function getUniqueStates() {
  const filePath = path.join(process.cwd(), "data", "unit.json");
  const content = await fs.readFile(filePath, "utf8");
  const data = JSON.parse(content);
  const uniqueStatesMap = new Map();
  data.forEach((item: any) => {
    if (item.state_id && item.state_name) {
      if (!uniqueStatesMap.has(item.state_id)) {
        uniqueStatesMap.set(item.state_id, {
          state_id: item.state_id,
          state_name: item.state_name,
        });
      }
    }
  });

  // Convert the Map values back into a clean array
  return Array.from(uniqueStatesMap.values());
}