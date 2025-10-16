const express = require('express');
const cors = require('cors');
const app = express();
const mongoose = require('mongoose');
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://shivendrapagadala_db_user:qpalzm123@cluster0.iyz6rhj.mongodb.net/mydb?retryWrites=true&w=majority&appName=Cluster0")

.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

app.get('/', (req, res) => {
    res.send('Hello World');
});



const todoschema = new mongoose.Schema({
    text:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        default:false
    }
});

const Todo = mongoose.model('Todo', todoschema);

app.post('/create', async (req, res) => {
    const todo = new Todo({
        text: req.body.text
    });
    await todo.save();
    res.send(todo);
});

app.get('/todos', async (req, res) => {
    const todos = await Todo.find();
    res.send(todos);
});