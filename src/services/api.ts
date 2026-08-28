const API_URL = process.env.API_URL || "http://localhost:3000";

export async function analyzeFood(text: string) {
  const response = await fetch(`${API_URL}/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });
  if(!response.ok) {
    throw new Error("Failed to analyze food");
  }
  return response.json();
}
