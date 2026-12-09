
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Contact Form
app.post("/api/contact", async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }

    try {
        const text = `
📩 NEW PORTFOLIO MESSAGE

👤 Name: ${name}
📧 Email: ${email}

💬 Message:
${message}
        `;

        const response = await fetch(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    chat_id: process.env.CHAT_ID,
                    text: text
                })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.ok) {
            throw new Error("Telegram message failed");
        }

        res.json({
            message: "Message sent successfully!"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Failed to send message."
        });
    }
});

// Start Server
app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port 3000");
});
