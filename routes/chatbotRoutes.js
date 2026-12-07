const express = require('express');

const router = express.Router();

const axios = require('axios');

router.post('/chat', async (req, res) => {

    try {

        const userMessage = req.body.message;

        const response = await axios.post(

            'https://openrouter.ai/api/v1/chat/completions',

            {
                model: 'openai/gpt-3.5-turbo',

                messages: [

                    {
                        role: 'user',
                        content: userMessage
                    }

                ]

            },

            {
                headers: {

                    'Authorization':
                    `Bearer ${process.env.OPENROUTER_API_KEY}`,

                    'Content-Type':
                    'application/json'

                }
            }

        );

        const reply =
        response.data.choices[0]
        .message.content;

        res.json({
            reply: reply
        });

    } catch (error) {

        console.log(
            error.response?.data ||
            error.message
        );

        res.json({
            reply: 'AI Error'
        });

    }

});

module.exports = router;