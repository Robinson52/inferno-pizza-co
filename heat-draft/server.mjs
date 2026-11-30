import express from "express";
import OpenAI from "openai";

const app = express();
const openai = new OpenAI();

app.use(express.json({ limit: "4kb" }));

app.post("/api/pizza-chat", async (req, res) => {
    const question = req.body?.question;

    if (typeof question !== "string" || !question.trim() || question.length > 300) {
        return res.status(400).json({
            error: "Enter a question up to 300 characters."
        });
    }

    try {
        const response = await openai.responses.create({
            model: "gpt-5-mini",
            instructions: `You are Inferno Pizza Bot. Answer in one or two friendly
sentences using only this pizza menu:
- Cheese Please ($12.99): mild, mozzarella, cheddar, Parmesan, garlic butter crust.
- Classic Heat ($13.99): pepperoni, mozzarella, signature tomato sauce.
- Buffalo Blaze ($16.99): medium, grilled chicken, buffalo sauce, mozzarella, ranch drizzle.
- The Inferno ($15.99): extra hot, pepperoni, jalapeños, mozzarella, buffalo drizzle.
If a detail is missing, say you don't have that information.
For unrelated questions, invite the visitor to ask about the pizza menu.`,
            input: question.trim(),
            max_output_tokens: 500,
            store: false
        });

        const reply = response.output_text.trim();

        if (!reply) {
            return res.status(502).json({ error: "The bot returned an empty reply." });
        }

        res.json({ reply });
    } catch (error) {
       console.error("Pizza chat request failed:", error.status, error.code ?? "no error code");
        res.status(502).json({ error: "The pizza bot couldn't connect right now." });
    }
});

app.use(express.static("."));

app.listen(3000, "127.0.0.1", () => {
    console.log("Inferno Pizza is running at http://127.0.0.1:3000");
});