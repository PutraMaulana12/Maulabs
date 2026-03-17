// api/chat.js
export default async function handler(req, res) {
    // API Key ini akan kita simpan di Dashboard Vercel, bukan ditulis di sini!
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY; 
    const MODEL_NAME = "gemini-2.5-flash"; 
    const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${GEMINI_API_KEY}`;

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Hanya menerima metode POST' });
    }

    try {
        const response = await fetch(URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({ error: "Gagal menghubungi server Gemini" });
    }
}