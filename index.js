require('dotenv').config()
const express = require('express');
const app = express();
const cors = require('cors')

app.use(express.json()) // for json post to work
app.use(cors()) // use the cors middleware

const db = require("./models");

// Routers
app.use("/api/auth", require("./routes/auth"));
app.use("/api/sections", require("./routes/sections"));
app.use("/api/media", require("./routes/media"));
app.use("/api/posts", require("./routes/posts"));

db.sequelize.sync().then(() => {
    app.listen(3001, () => {
        console.log('Server running on port 3001');
    });
});