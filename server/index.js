// server/index.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
// const PORT = 5000; // Our backend will run on localhost:5000
const PORT = process.env.PORT || 5000; 

// === Middleware (Helpers) ===
// app.use(cors()); Allows frontend to connect

app.use(cors({
    origin: '*', // Allow any domain to connect (simplest for first deployment)
    credentials: true
}));
app.use(express.json()); // Allows us to parse JSON data sent from frontend

// === Database Connection ===
    const MONGODB_URI = "mongodb+srv://muzzamil3882_db_user:TwPekpbXkSRB6vvd@cluster07.fffon23.mongodb.net/?appName=Cluster07";

mongoose.connect(MONGODB_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully!"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err));


// === The Data Model (Schema) ===
// This defines what a "Todo" item looks like in the database
const TodoSchema = new mongoose.Schema({
    task: {
        type: String,
        required: true // The task text is required
    },
    done: {
        type: Boolean,
        default: false // By default, a new task is not done
    }
});

// Create the model based on the schema
const TodoModel = mongoose.model("todos", TodoSchema);


// === API Routes (CRUD Operations) ===

// 1. READ (GET): Get all todos stored in the DB
app.get('/get', async (req, res) => {
    try {
        // Find everything inside the TodoModel
        const result = await TodoModel.find({});
        res.json(result); // Send the results back to the frontend
    } catch (err) {
        res.json(err);
    }
});

// 2. CREATE (POST): Add a new todo
app.post('/add', async (req, res) => {
    const taskFromFrontend = req.body.task; // Get task data sent from frontend
    try {
        // Create a new todo using our model
        const newTodo = new TodoModel({ task: taskFromFrontend });
        await newTodo.save(); // Save it to DB
        res.json(newTodo); // Send back the newly created item
    } catch (err) {
        res.json(err);
    }
});

// 3. UPDATE (PUT): Mark a todo as done/not done
// We need the ID of the specific todo to update it
app.put('/update/:id', async (req, res) => {
    const id = req.params.id; // Get the ID from the URL
    try {
        // Find the item by ID, and flip its 'done' status
        const updatedTodo = await TodoModel.findById(id);
        updatedTodo.done = !updatedTodo.done;
        await updatedTodo.save();
        res.json(updatedTodo);
    } catch (err) {
        res.json(err);
    }
})

// 4. DELETE (DELETE): Remove a todo
app.delete('/delete/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const result = await TodoModel.findByIdAndDelete(id);
        res.json(result);
    } catch (err) {
        res.json(err);
    }
})


// === Start the Server ===
// app.listen(PORT, () => {
//     console.log(`✅ Server is running on port ${PORT}`);
// });
app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});