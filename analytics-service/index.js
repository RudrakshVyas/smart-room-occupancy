

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3003;

app.use(cors());
app.use(bodyParser.json());


mongoose.connect('mongodb://127.0.0.1:27017/roomdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.once('open', () => {
  console.log('✅ Connected to MongoDB for analytics');
});

const eventSchema = new mongoose.Schema({
  roomId: String,
  status: String,
  timestamp: Date,
});

const RoomEvent = mongoose.model('RoomEvent', eventSchema);


app.get('/api/analytics/room/:roomId', async (req, res) => {
  const roomId = req.params.roomId;

  try {
    const totalOccupied = await RoomEvent.countDocuments({
      roomId: roomId,
      status: 'occupied',
    });

    res.status(200).json({
      roomId: roomId,
      totalOccupied: totalOccupied,
    });
  } catch (err) {
    console.error('Analytics Error:', err.message);
    res.status(500).json({ error: 'Analytics query failed' });
  }
});

app.listen(PORT, () => {
  console.log(`📊 Analytics Service running on port ${PORT}`);
});
