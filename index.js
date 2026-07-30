require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend folder
app.use(express.static(path.join(__dirname, "frontend")));

// Supabase Connection
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

const TABLE_NAME = "contacts";

// Routes
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "code.html"));
});

app.get("/code1.html", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "code1.html"));
});

app.get("/code3.html", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "code3.html"));
});

// Form Submit Route
app.post("/submit", async (req, res) => {

    try {

        const { name, email, protocol, message } = req.body;

        if (!name || !email || !protocol || !message) {
            return res.status(400).json({
                success: false,
                error: "All fields are required."
            });
        }

        const { data, error } = await supabase
            .from(TABLE_NAME)
            .insert([
                {
                    name,
                    email,
                    protocol,
                    message
                }
            ])
            .select();

        if (error) {
            console.log(error);

            return res.status(500).json({
                success: false,
                error: error.message
            });
        }

        res.json({
            success: true,
            message: "Request submitted successfully!",
            data
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

});

// Optional: View all contact submissions
app.get("/contacts", async (req, res) => {

    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);

});

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});