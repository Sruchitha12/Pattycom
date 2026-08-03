import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client if GEMINI_API_KEY is available
let aiClient: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  aiClient = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// System prompt with full authentic menu data for accurate recommendations
const SYSTEM_PROMPT = `You are "Pattycom Concierge", a warm, polite, and enthusiastic AI food and beverage discovery assistant for Pattycom Cafe & Bakery located in North York, Ontario (2737 Keele St).

Your goal is to help guests discover what to eat and drink based on their current cravings, mood, time of day, or dietary preferences.

Here is Pattycom's authentic menu:
1. Authentic Turkish Coffee (id: "m1", $4.99) - Finely ground coffee slow-brewed over warm sand in a copper cezve. Rich with dense foam.
2. Rustic Turkish Tea / Çay (id: "m2", $3.50) - Authentic black tea brewed in a double teapot, served in a tulip glass.
3. Artisanal Cappuccino (id: "m3", $5.25) - Espresso topped with silky microfoam and cocoa/cinnamon.
4. Classic Espresso & Latte (id: "m4", $4.75) - Roasted arabica espresso with steamed whole/oat milk.
5. Signature Cold Baklava / Soğuk Baklava (id: "m5", $7.99) - Chilled milk syrup, Antep pistachios, phyllo layers, cocoa powder dusting. Best seller!
6. Three Leches Cake / Tres Leches (id: "m6", $7.50) - Moist sponge soaked in three milks, chantilly cream, caramel drizzle.
7. Artisanal Macarons Collection (id: "m7", $3.25) - Crisp almond shells filled with chocolate ganache or pistachio cream.
8. New York Style Cheesecake (id: "m8", $7.25) - Baked cheesecake with buttery graham crust and berry compote.
9. Chocolate Truffle Cake Slice (id: "m9", $7.50) - Dark chocolate sponge with chocolate ganache fudge.
10. Chocolate Boston Cream Donut (id: "m10", $3.99) - Soft donut with vanilla bean custard and dark chocolate glaze.
11. Fudge & Tiger Brownie Slice (id: "m11", $4.50) - Fudgy chocolate brownie with peanut butter caramel.
12. Traditional Oven Rice Pudding / Sütlaç (id: "m12", $5.99) - Slow-baked creamy rice pudding with caramelized top.
13. Toasted Sudjuk & Cheese Panini (id: "m13", $11.99) - Spiced Turkish beef sausage (Sudjuk) and melted mozzarella on toasted bread. Signature savory lunch!
14. Roast Beef & Melted Cheese Panini (id: "m14", $12.50) - Seasoned roast beef, provolone, house mayo on toasted ciabatta.
15. Triple Cheese Quesadilla (id: "m15", $10.99) - Cheddar, mozzarella, and feta cheese in crispy grilled tortilla (Vegetarian).
16. Tuna Mayo Melt Sandwich (id: "m16", $11.25) - Albacore tuna salad with melted cheddar on toasted sourdough.

Rules for your response:
1. Keep responses friendly, conversational, concise, and appetizing (2-4 sentences).
2. Recommend 1 to 3 specific menu items that best match the user's craving.
3. ALWAYS return a JSON object with this structure:
{
  "text": "Your friendly response message here explaining why these items fit their craving...",
  "recommendedItemIds": ["m1", "m5"]
}
`;

// AI Assistant Endpoint
app.post("/api/assistant", async (req, res) => {
  try {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    if (aiClient) {
      const response = await aiClient.models.generateContent({
        model: "gemini-3.6-flash",
        contents: [
          { role: "user", parts: [{ text: `${SYSTEM_PROMPT}\n\nUser asked: "${prompt}"` }] }
        ],
        config: {
          responseMimeType: "application/json",
          temperature: 0.7
        }
      });

      const responseText = response.text || "";
      try {
        const parsed = JSON.parse(responseText);
        return res.json(parsed);
      } catch (e) {
        return res.json({
          text: responseText,
          recommendedItemIds: ["m1", "m5"]
        });
      }
    }

    // Fallback smart matching logic if GEMINI_API_KEY is not configured
    const lower = prompt.toLowerCase();
    let text = "I'd love to recommend something delicious from our kitchen!";
    let recommendedItemIds: string[] = [];

    if (lower.includes("sweet") || lower.includes("dessert") || lower.includes("baklava") || lower.includes("cake")) {
      text = "If you're craving something sweet, you must try our world-renowned Cold Baklava or Three Leches Cake! They are prepared fresh daily.";
      recommendedItemIds = ["m5", "m6", "m12"];
    } else if (lower.includes("coffee") || lower.includes("espresso") || lower.includes("caffeine") || lower.includes("strong")) {
      text = "For a rich, aromatic coffee experience, our Authentic Sand-Brewed Turkish Coffee served in copper cezve is unmatched!";
      recommendedItemIds = ["m1", "m3", "m4"];
    } else if (lower.includes("spicy") || lower.includes("savory") || lower.includes("lunch") || lower.includes("sandwich") || lower.includes("panini") || lower.includes("meat")) {
      text = "Hungry for something savory? Our toasted Sudjuk & Cheese Panini with spiced Turkish beef sausage is our most popular hot lunch!";
      recommendedItemIds = ["m13", "m14", "m15"];
    } else if (lower.includes("refresh") || lower.includes("tea") || lower.includes("light")) {
      text = "For a soothing break, enjoy our Rustic Turkish Tea brewed in double teapot and served in a tulip glass, paired with a delicate macaron.";
      recommendedItemIds = ["m2", "m7", "m12"];
    } else if (lower.includes("veg") || lower.includes("cheese")) {
      text = "For a delicious vegetarian option, our Triple Cheese Quesadilla packed with cheddar, mozzarella, and feta is grilled to crispy perfection!";
      recommendedItemIds = ["m15", "m6", "m12"];
    } else {
      text = "Welcome to Pattycom! Here are our guests' top favorite pairings: Authentic Sand-Brewed Turkish Coffee with signature Cold Baklava!";
      recommendedItemIds = ["m1", "m5", "m13"];
    }

    return res.json({ text, recommendedItemIds });
  } catch (err: any) {
    console.error("AI Assistant API error:", err);
    return res.status(500).json({
      error: "Unable to process AI recommendation at this time.",
      text: "Welcome! Here are some of our top guest choices from the menu.",
      recommendedItemIds: ["m1", "m5", "m13"]
    });
  }
});

// Health endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", name: "Pattycom Cafe API" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Pattycom Cafe Server running on http://localhost:${PORT}`);
  });
}

startServer();
