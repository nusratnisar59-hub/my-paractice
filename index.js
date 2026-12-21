let express = require('express');
let app = express();

// Body JSON read karne ke liye middleware zaroori hai
app.use(express.json());

app.get("/",(req,res)=>{ 
    res.send({status:1,msg:"Home page Api"});
});

app.get('/news',(req,res)=>{ 
    res.send({status:1,msg:"News Api"});
});

app.get('/news/:id',(req,res)=>{
    let currentId = req.params.id;
    res. send({status:1,msg:"News Detail Api", id: currentId});
});

app.get('/products',(req,res)=>{ 
    res.send({status:1,msg:"Products Api"});
});

app.post('/login',(req, res)=>{
    // console.log("Body Data:", req.body);
    // console.log("Query Data:", req.query);

     
    res.status(200).json({
        status: 1,
        msg: "Login Api",
        bodyData: req.body,
        queryData: req.query,
    });
    
    // Sirf aik dafa response bhejein
    // res.send({
    //     status: 1,
    //     msg: "Login Api",
    //     bodyData: req.body,
    //     queryData: req.query,
    // });
});

app.listen("3001",()=>{
    console.log("Server is running on port 3001");
});





// let express = require('express');
// let app = express();

// app.get("/",(req,res)=>{ //http://localhost:3000/
//     res.send({status:1,msg:"Home page Api"});
// });
// app.get('/',(req,res)=>{ //http://localhost:3000/news
//     res.send({status:1,msg:"News Api"});
// });



// app.get('/products',(req,res)=>{ //http://localhost:3000/products
//     res.send({status:1,msg:"Products Api"});
// });

// app.post('/login',(req, res)=>{
//     console.log(req.body)
//     console.log(req.query)
//     res.send({
//         status:1,
//         msg:"Login Api",
//         bodyData:req.body,
//         queryData:req.query,
//     });
//     res.send({status:1,msg:"Login Api"});
// });

// app.listen("3001",()=>{
//     console.log("Server is running on port 3001");
// });

