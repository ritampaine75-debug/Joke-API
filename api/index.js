const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection (Replace with your URI in Vercel Dashboard)
mongoose.connect(process.env.MONGO_URI);

const JokeSchema = new mongoose.Schema({
    text: String,
    category: String,
    clicks: { type: Number, default: 0 }
});
const Joke = mongoose.model('Joke', JokeSchema);

// Endpoint: Get Random Joke & Track Usage
app.get('/api/joke', async (req, res) => {
    const count = await Joke.countDocuments();
    const random = Math.floor(Math.random() * count);
    const joke = await Joke.findOne().skip(random);
    
    // Tracking usage logic
    if(joke) {
        joke.clicks += 1;
        await joke.save();
    }
    res.json(joke);
});

// Admin: Add Joke (Password 123 check should be in frontend)
app.post('/api/add', async (req, res) => {
    const newJoke = new Joke(req.body);
    await newJoke.save();
    res.json({ message: "Success" });
});

module.exports = app;
