const express = require('express');
const mongoose =require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const TodoModel = require('./Models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/todoapp')
    .then(()=> console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// API routes
app.get('/tasks', async (req, res) => {
    try {
        const tasks = await TodoModel.find().sort({ createdAt: -1 });
        res.json(tasks);
    } catch(err){ res.status(500).json({ error: 'Failed to fetch tasks' }); }
});

app.post('/tasks', async (req, res) => {
    try {
        const { text, done } = req.body;
        const task = new TodoModel({ text, done });
        await task.save();
        res.status(201).json(task);
    } catch(err){ res.status(500).json({ error: 'Failed to create task' }); }
});

app.put('/tasks/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await TodoModel.findByIdAndUpdate(id, req.body, { new: true });
        if(!updated) return res.status(404).json({ error: 'Task not found' });
        res.json(updated);
    } catch(err){ res.status(500).json({ error: 'Failed to update task' }); }
});

app.delete('/tasks/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await TodoModel.findByIdAndDelete(id);
        if(!deleted) return res.status(404).json({ error: 'Task not found' });
        res.json({ success: true });
    } catch(err){ res.status(500).json({ error: 'Failed to delete task' }); }
});

// Serve frontend static files if the build exists
const frontendDist = path.join(__dirname, '..', 'Frontend', 'dist');
if (fs.existsSync(frontendDist)){
    app.use(express.static(frontendDist));
    app.get('*', (req, res) => res.sendFile(path.join(frontendDist, 'index.html')));
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
});