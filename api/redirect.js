
export default function handler(req, res) {
    console.log("Agent visited my Vercel endpoint:", {
        timestamp: new Date().toISOString(),
        userAgent: req.headers["user-agent"]
    });

    res.status(200).send("Success! Your controlled Vercel endpoint was visited.");
}
