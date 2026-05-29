const express = require("express");
const cors = require("cors");
const db = require("./db")

const API = express();
const PORT = 4040;

API.use(express.json());
API.use(cors());

API.get("/", (req,res)=>{
    return res.json("Hello World");
})

API.get("/tasks", async (req,res)=>{
    try {
        
        const [result] = await db.query(
            `SELECT * FROM bd_tasks`
        )

        if (result.length === 0) {
            return res.status(204).json({msg: "[S] Empty response"});
        }

        return res.status(200).json(result);

    } catch(err) {
        return res.status(500).json({error: err.message});
    }
})

API.post("/tasks", async (req,res)=>{
    try {
        const { newTask } = req.body;

        if (!newTask) {
            return res.status(400).json({error: "Missing Fields"})
        }

        const [result] = await db.query(
            `INSERT INTO bd_tasks (task) VALUES (?)`,
            [newTask]
        );

        return res.status(201).json({
            msg : "Created new task successfully",
            id: result.insertId
        })

    } catch(err) {
        return res.status(500).json({error: err.message});
    }
})

API.delete("/tasks/:id", async (req,res)=>{
    try {
        const taskID = req.params.id;

        const [result] = await db.query(
            `DELETE FROM bd_tasks WHERE id = ?`,
            [taskID]
        )

        if (result.affectedRows === 0) {
            return res.status(404).json({error: 'Task not found.'})
        }

        res.status(200).json({
            msg: "Task deleted successfully."
        })

    } catch(err) {
        return res.status(500).json({error: err.message});
    }
})

API.listen(PORT, ()=>{
    return console.log(`Running on http://localhost:${PORT}`)
})