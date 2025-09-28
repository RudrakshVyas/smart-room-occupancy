const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
const PORT = 3002;


const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/roomdb';



app.use(bodyParser.json());

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));


const roomSchema = new mongoose.Schema({
  roomId: String,
  status: String,
  timestamp: String,
});

const RoomEvent = mongoose.model('RoomEvent', roomSchema);


app.get('/', (req, res) => {
  res.send('Data Service is running');
});

app.post('/api/save', async (req, res) => {
  try {
    const { roomId, status, timestamp } = req.body;

    if (!roomId || !status || !timestamp) {
      return res.status(400).json({ error: 'Missing fields: roomId, status, timestamp are required' });
    }

    const newEvent = new RoomEvent({ roomId, status, timestamp });
    await newEvent.save();

    console.log('💾 Event saved:', newEvent);
    res.status(200).json({ message: 'Data saved to MongoDB', data: newEvent });
  } catch (err) {
    console.error('❌ Error saving to DB:', err);
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Data Service running on port ${PORT}`);
});
