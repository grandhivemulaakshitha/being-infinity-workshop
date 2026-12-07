
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const users = [
    {
        id: 1,
        name: "John Doe",
        image: "john.png",
        gender: "Male"
    },
    {
        id: 2,
        name: "Jane Doe",
        image: "jane.png",
        gender: "Female"
    },
    
];

// GET API

app.get("/api/users", function(req, res) {

    if (users.length === 0) {
        return res.status(200).json({
            "message": "0 users found"
        });
    }

    res.status(200).json(users);

});

// POST API

app.post("/api/users", function(req, res) {

    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image
    };

    users.push(newUser);

    res.status(201).json(newUser);

});

app.use(express.static("frontend"));

console.log("Im in server.js");
console.log("iam in vmeg");

app.listen(port, function() {
    console.log("server is running on port: http://localhost:" + port);
});
