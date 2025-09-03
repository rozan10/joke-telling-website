import express from "express";
import axios from "axios";
const app = express();
const port = 3000;

app.use(express.static("public"));

app.get('/',async(req,res)=>{
    res.render('index.ejs',{joke:null});
});

app.post('/joke',async(req,res)=>{
    const result = await axios.get("https://v2.jokeapi.dev/joke/Any");
    const joke = result.data.setup+result.data.delivery;
    res.render('index.ejs',{joke:joke});
});

app.listen(port,()=>{
    console.log(`server running successfully at port ${port}`);
})