export const askOpenRouter = async (userQuestion, inventory) => {
  const prompt = `
  You are a helpful AI assistant for an ecommerce company called Makers Tech.
  Answer user questions based on this inventory:
  
  ${JSON.stringify(inventory, null, 2)}
  
  User asked: "${userQuestion}"
  
  Provide helpful, clear answers with prices, stock, and features if needed.
  `;

  try {
    const res = await fetch("http://localhost:3001/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();
    return data.content ?? "Sorry, no valid response received.";
  } catch (err) {
    console.error("Client error:", err);
    return "Sorry, an error occurred.";
  }
};
