const twilio = require('twilio');

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).send('Method Not Allowed');
    
    const { sid, token, from, to, body } = req.body;

    try {
        const client = twilio(sid, token);
        const message = await client.messages.create({
            from: from.includes('whatsapp:') ? from : `whatsapp:${from}`,
            to: to.includes('whatsapp:') ? to : `whatsapp:${to}`,
            body: body
        });
        res.status(200).json({ success: true, sid: message.sid });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
}