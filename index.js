const express=require('express');
const connectMongo = require('./db');
const authRoute=require('./routes/auth')

const PORT=process.env.PORT||3001;
const app=express();

app.use(express.json());
connectMongo();

app.use('/api/auth',authRoute);


app.listen(PORT,()=>console.log(`node is running on port ${PORT}`))