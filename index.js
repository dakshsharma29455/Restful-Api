const express = require("express")
const app = express()
const port = 8000;
const path = require("path");
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
let posts = [
    {
        username : "daksh",
        content : "i am B.tech student",
    },
    {
        username : "daksh",
        content : "i am B.tech student",
    },
    {
        username : "daksh",
        content : "i am B.tech student",
    },
    {
        username : "daksh",
        content : "i am B.tech student",
    },
];
app.get("/posts", (req, res ) => {
    res.render("index.ejs", { posts});

});
app.listen(port, () => {
    console.log("listening tp port : 8000");
});

