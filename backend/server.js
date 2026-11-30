
 
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const server = express();
const port = process.env.PORT || 3001;

server.use(express.json());
server.use(cors());


const githubRoute = require("./routes/githubRoutes")
const leetCodeRoute = require("./routes/leetCodeRoute")


server.use("/api/github", githubRoute);
server.use("/api/leetcode", leetCodeRoute)


server.use((error, req, res, next) => {
    console.error(error);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});



server.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`)
})
