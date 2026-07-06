import express from "express";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use((req,res, next) =>{
    res.header("Access-Control-Allow-Origin","*");
    res.header("Access-Control-Allow-Headers","Content-Type");
    res.header("Access-Control-Allow-Methods","GET,POST,OPTIONS");

    if(req.method ==="OPTIONS"){
        return res.sendStatus(200);
    }
    next();

});

//Dummy database
const users =[
    {
        email:"monalisasahu@gmail.com",
        password:"monalisa123"
    },
    {
        email:"kavanashree@gmail.com",
        password:"kavana123"
    },
    {
        email:"romishranjan@gmail.com",
        password:"romish123"
    }
];
//Home route
app.get("/", (req,res)=>{
    res.send("Login API is running");
});
//login route
app.post("/login", (req, res)=>{
    const {email, password}= req.body;
    const user = users.find(u => u.email === email);

    if(user&& user.password === password){
        res.status(200).json({message:"login successful"});
    }else{
        res.status(401).json({message:"Invalid credentials"});
    }
});
//start server
app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
});