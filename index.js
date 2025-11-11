const express=require('express');
const cors=require('cors');
const connectMongo = require('./db');
const authRoute=require('./routes/auth');
const notesRoute=require('./routes/notes');

const PORT=process.env.PORT||5001;
const app=express();

app.use(cors());
app.use(express.json());
connectMongo();

app.use('/api/auth',authRoute);
app.use('/api/notes',notesRoute);


app.listen(PORT,()=>console.log(`node is running on port ${PORT}`))