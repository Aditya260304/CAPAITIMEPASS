const cds = require('@sap/cds');
const axios = require('axios');

module.exports = cds.service.impl(function () {
  const { Conversations } = this.entities;

  this.on('chat', async req => {
    const userInput = req.data.input;

    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'meta-llama/llama-3.3-70b-instruct',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful SAP enterprise assistant.'
            },
            {
              role: 'user',
              content: userInput
            }
          ],
          temperature: 0.7
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost',
            'X-Title': 'SAP CAP AI Agent'
          }
        }
      );

      const aiResponse =
        response.data.choices[0].message.content || 'No response received.';

      // await INSERT.into(Conversations).entries({
      //   userInput,
      //   aiResponse,
      //   sessionId: `session-${Date.now()}`
      // });

      return aiResponse;
    } catch (err) {
      console.error(err.response?.data || err.message);
      req.error(500, 'Failed to get response from OpenRouter');
    }
  });
});