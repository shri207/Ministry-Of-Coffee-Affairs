import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client lazily/safely
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return null;
    }
    return new GoogleGenAI({ apiKey });
  };

  // API Route: AI Barista Recommendations
  app.post('/api/barista-recommend', async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const ai = getAiClient();
      if (!ai) {
        // Fallback response when GEMINI_API_KEY is not configured
        return res.json({
          reply: `For "${prompt}", our head barista recommends our double-shot Flat White with an Artisanal Sourdough Avocado Toast or New York Cheesecake!`,
          recommendedDrinkId: 'c1',
          recommendedFoodId: 'f5'
        });
      }

      const systemInstruction = `You are the Head Barista & Coffee Sommelier at "Ministry Of Coffee Affairs" (MOCA) in Madhapur, Hyderabad.
Your job is to recommend coffee and continental food items from MOCA's menu based on the user's mood, taste preference, or work needs.

MOCA Menu Items:
Coffee Items:
- c1: Flat White (₹240, Double ristretto, microfoam, Chikmagalur arabica)
- c2: Salted Caramel Coffee (₹280, Pink Himalayan salt, butterscotch)
- c3: Rose Cold Brew (₹260, 24-hr steeped, damask rose)
- c4: Classic Cappuccino (₹220, Cinnamon dusting)
- c5: MOCA Iced Cold Coffee (₹260, Vanilla ice cream blend)
- c6: Spanish Latte (₹270, Condensed milk, rich espresso)
- c7: Single Origin Pour Over (₹290, Ethiopia Yirgacheffe, floral notes)
- c8: Double Ristretto Espresso (₹180, Intense dark roast)

Food Items:
- f1: Chicken Alfredo Pasta (₹420, Creamy parmesan fettuccine)
- f2: Chicken Tikka Rice Bowl (₹390, Saffron rice, mint glaze)
- f3: Wood-Fired Truffle & Chicken Pepperoni Pizza (₹520)
- f4: MOCA Gourmet Smash Burger (₹380, Double patty, smoked cheddar)
- f5: New York Baked Cheesecake (₹290, Blueberry compote)
- f6: Creamy Basil Pesto Pasta (₹390, Pine nuts, parmesan)
- f7: Artisanal Sourdough Avocado Toast (₹340, Hass avocado)
- f8: Warm Belgian Chocolate Lava Cake (₹310)

Respond in a warm, sophisticated, conversational tone (2-3 sentences).
Return a JSON format response:
{
  "reply": "Your response text...",
  "recommendedDrinkId": "c1",
  "recommendedFoodId": "f1"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text || '';
      try {
        const parsed = JSON.parse(responseText);
        return res.json(parsed);
      } catch {
        return res.json({
          reply: responseText || 'Our baristas recommend our signature Flat White and Cheesecake!',
          recommendedDrinkId: 'c1',
          recommendedFoodId: 'f5'
        });
      }
    } catch (err: any) {
      console.error('Barista API Error:', err);
      return res.json({
        reply: 'Based on your preference, our Flat White paired with New York Cheesecake is the ultimate MOCA recommendation!',
        recommendedDrinkId: 'c1',
        recommendedFoodId: 'f5'
      });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', cafe: 'Ministry Of Coffee Affairs' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MOCA Server running on http://localhost:${PORT}`);
  });
}

startServer();
