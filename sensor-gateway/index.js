const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3001;

app.use(express.json());

app.post('/api/occupancy', async (req, res) => {
  const { roomId, status } = req.body;

  const event = {
    roomId,
    status,
    timestamp: new Date().toISOString(),
  };

  try {
    console.log('Sending to data service:', event);
    const response = await axios.post('http://127.0.0.1:3002/api/save', event);
    console.log('Response from data service:', response.data);
    res.status(200).json({ message: 'Occupancy event forwarded successfully' });
  } catch (error) {
    console.error('Error forwarding data:', error.message);
    res.status(500).json({ error: 'Failed to forward event to data service' });
  }
});


app.listen(PORT, () => {
  console.log(`Sensor Gateway running on port ${PORT}`);
});
