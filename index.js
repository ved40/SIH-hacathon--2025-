const express = require("express");
const app = express();
let port = 8080;
const mysql = require("mysql2");
const path = require("path");
const multer = require("multer")


app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));


app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "public")));



const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'SIH',
    password: 'Ved@4045'
});

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.get("/", (req, res) => {
    res.render("home.ejs");
})

app.get("/about-us", (req, res) => {
    res.render("about.ejs");
})

app.get("/report", (req, res) => {
    res.render("report.ejs")
})

app.post("/report", upload.single("image"), (req, res) => {
    const username = req.body.username;
    const problem = req.body.problem;
    const date = req.body.date;
    const image = req.file;
    const location = req.body.location

    if (!image) return res.send("No image uploaded");

    const sql = "INSERT INTO issues (username, problem, date, image,location) VALUES (?, ?, ?, ?, ?)";
    connection.query(sql, [username, problem, date, image.buffer, location], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Database error");
        }
        res.render("sucess.ejs");
    });
});

app.get("/view-reports", (req, res) => {
    let q = "SELECT username,problem,date,location FROM issues";
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let results = result;
            res.render("views.ejs", { results })
        })
    } catch (err) {
        console.log(err);
    }

})

app.get("/how-to-use", (req, res) => {
    res.render("how.ejs")
})

app.listen(port, () => {
    console.log(`app is listening on the port${port}`)
})