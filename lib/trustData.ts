import fs from "node:fs/promises";
import path from "node:path";

export async function getTrustDataFromJson() {
  try {
    const filePath = path.join(process.cwd(), "data", "trustData.json");
    const file = await fs.readFile(filePath, "utf8");
    return JSON.parse(file);
  } catch (error) {
    console.error("Error reading trust data:", error);
    return { suc: 0, data: [] };
  }
}