const axios = require("axios");

const sendWhatsAppMessage = async (
    phone,
    message
) => {

    try {

        await axios.post(
            `https://graph.facebook.com/v23.0/${process.env.PHONE_NUMBER_ID}/messages`,
            {
                messaging_product: "whatsapp",
                to: phone,
                text: {
                    body: message
                }
            },
            {
                headers: {
                    Authorization:
                        `Bearer ${process.env.WHATSAPP_TOKEN}`,
                    "Content-Type":
                        "application/json"
                }
            }
        );

        console.log(
            "Message Sent Successfully"
        );

    } catch (error) {

        console.error(
            error.response?.data ||
            error.message
        );

    }

};

module.exports = {
    sendWhatsAppMessage
};