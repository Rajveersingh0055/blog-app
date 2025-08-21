const express = require('express');
//const { console } = require('inspector');
//const { path } = require('express/lib/application');

const app = express(); // Initialize Express application to handle HTTP requests and responses

const port  = 8080;
const path = require('path');// here we are

const {v4 : uuidv4} = require('uuid'); // Importing uuid for generating unique IDs

 
app.use(express.urlencoded({extended:true}));

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    { 
        id: uuidv4(),
        username: "JohnDoe",
        content: "He want to learn Node.js",
    },
    {
        id: uuidv4(),
        username: "JaneDoe",
        content: "She is interested in learning Express.js"
    },
    {
        id: uuidv4(),
        username: "AliceWonder",
        content: "She loves exploring new technologies."
    },
    {
        id: uuidv4(),
        username: "BobBuilder",
        content: "He is a construction enthusiast."
    }
];


 app.get("/posts", (req, res) => {
    
    res.render("index", {posts});
 })

 app.get("/posts/new", (req, res) => {
    res.render("new");
});

app.post("/posts",(req,res)=>{
    //console.log(req.body);
    let { username, content } = req.body;
    let id = uuidv4();
    posts.push({id , username, content });
   // res.send("Form submitted successfully!");
   res.redirect("/posts");
})

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  //console.log(id);
  let post = posts.find((p) => id === p.id);
  //console.log(post);
   // console.log(post);  
  if (!post) {
    return res.status(404).send("Post not found");
  }

  res.render("show", { post });
});

// app.patch("/posts/:id", (req,res)=>{
//     let { id } = req.params;
//     /**
//      * The new content submitted in the request body.
//      * @type {string}
//      */
//     let newcontent = req.body.content;
//     console.log(id)
//     res.send("patch request working")
// });

app.listen(port ,()=>{
    console.log(`Server is running on port ${port}`);    
}); 