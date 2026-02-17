const express = require('express');
const users = require('./MOCK_DATA.json');
const app = express();
const fs = require('fs');
//middleware
app.use(express.urlencoded({extended:false}));
// this is a hybrid server
// if it want to return in react or flutter
app.get("/api/user",(req,res)=>{
   return res.json(users);
})

// for browser to render html
app.get("/",(req,res)=>{
const html =`
<ul>
${users.map(user=>`<li>${user.first_name}</li>`).join("")}
</ul>
`;
res.send(html);
})
// dynamic path
app.get('/api/user/:id',(req,res)=>{
    const id = Number(req.params.id);
    const user = users.find((user)=> user.id === id);
if(user){
    return res.json(user);
    }
    else{
        return res.status(404).json({message:"User not found"});
    }
});
app.post("/api/user",(req,res)=>{
    const body = req.body;
    // here +1 use to add id by user
    users.push({...body, id: users.length+1});
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
return res.json({status:"success", id: users.lengthC});
    })
});
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});