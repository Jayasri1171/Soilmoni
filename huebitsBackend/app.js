const express=require('express');
const cors=require('cors');
const cookieParser=require('cookie-parser');
const app=express();
const port=3000;

const mongoose=require('mongoose');
app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use("/auth",require('./Routers/Auth.js').AuthRouter);
app.use("/data",require('./Routers/Data.js').DataRouter);
app.use("/user",require('./Routers/User.js').UserRouter);
app.get('/',(req,res)=>{
    res.send('Hello World!');
});

mongoose.connect("mongodb+srv://22a91a0515:UDAY0908@cluster0.w3ges.mongodb.net/")
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`);
});