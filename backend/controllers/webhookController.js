const db = require("../db");

const {
    sendWhatsAppMessage
} = require("../services/whatsappService");

// VERIFY WEBHOOK
exports.verifyWebhook = (req, res) => {

    const mode =
        req.query["hub.mode"];

    const token =
        req.query["hub.verify_token"];

    const challenge =
        req.query["hub.challenge"];

    if (
        mode === "subscribe" &&
        token === process.env.VERIFY_TOKEN
    ) {

        return res.status(200)
            .send(challenge);

    }

    return res.sendStatus(403);
};

// RECEIVE MESSAGE
exports.receiveMessage = async (
    req,
    res
) => {

    try {

        const body = req.body;

        const message =
            body.entry?.[0]
                ?.changes?.[0]
                ?.value?.messages?.[0];

        if (!message) {
            return res.sendStatus(200);
        }

        const phone =
            message.from;

        const text =
            message.text?.body || "";

        // Save Incoming Message
        db.query(
            `INSERT INTO whatsapp_messages
            (customer_phone,message_type,message_text)
            VALUES (?,?,?)`,
            [
                phone,
                "Incoming",
                text
            ]
        );

        let reply = "";

        if (
            text.toLowerCase() === "hi" ||
            text.toLowerCase() === "hello"
        ) {

            reply =
`🙏 Welcome to Sardar Ji Restaurant

1. Malai Chaap - ₹200
2. Afghani Chaap - ₹220
3. Paneer Tikka - ₹250

Reply with item number.`;

        }
        else if (text === "1") {

            reply =
"Malai Chaap Selected.\nReply with quantity.";

        }
        else if (text === "2") {

            reply =
"Afghani Chaap Selected.\nReply with quantity.";

        }
        else {

            reply =
"Please type Hi to start ordering.";

        }

        await sendWhatsAppMessage(
            phone,
            reply
        );

        db.query(
            `INSERT INTO whatsapp_messages
            (customer_phone,message_type,message_text)
            VALUES (?,?,?)`,
            [
                phone,
                "Outgoing",
                reply
            ]
        );

        res.sendStatus(200);

    } catch (error) {

        console.error(error);

        res.sendStatus(500);

    }

};