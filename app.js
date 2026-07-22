const express = require("express");
const path = require("path");

const app = express();


// View engine setup
app.set("view engine", "ejs");


// Views folder path
app.set("views", path.join(__dirname, "views"));


// Public folder (CSS, Images, JavaScript)
app.use(express.static(path.join(__dirname, "public")));


// Home route
app.get("/", (req, res) => {
    res.render("pages/index");
});


// Server start
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});