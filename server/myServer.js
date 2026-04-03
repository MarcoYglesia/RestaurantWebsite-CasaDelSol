const express = require('express');
const app = express();
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');

let db;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static('../public'));

const PORT = 8080;

app.get("/", (req, res) => {
    res.sendFile(__dirname + '/../public/index.html');
});

app.get("/allteams", async (req, res) => {
    try {
        let collection = db.collection("Team");
        let result = await collection.find().toArray();
        res.json(result);
    }
    catch (e) {
        console.log(e);
        res.status(500).send("Error reading teams");
    }
});

async function connectDB() {
    const uri = "mongodb://localhost:27017/";
    const client = new MongoClient(uri);

    try {
        await client.connect();
        db = client.db("Basketball");
        console.log("Connected to MongoDB");
    }
    catch (error) {
        console.log(error);
    }
}

connectDB();

app.listen(PORT, () => {
    console.log("Now listening on port " + PORT);
});