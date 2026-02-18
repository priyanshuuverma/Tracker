import app from "./App.js";
import { Worker } from "worker_threads";
import path from "path";
import { fileURLToPath } from "url";
 

const port = 3000;


const Thread_count = 5;

function createWorkee(){
    return new Promise((resolve,rejects));
}
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/non-blocking", (req, res) => {
    res.status(200).send("This page is non-blocking.");
});

app.get("/blocking", (req, res) => {

    const worker = new Worker(path.join(__dirname, "worker.js"));

    worker.on("message", (data) => {
        res.status(200).send(`Result is ${data}`);
    });

    worker.on("error", (err) => {
        res.status(400).send(`Error came at ${err.message}`);
    });

});

app.listen(port, () => {
    console.log(`App is running on port ${port}`);
});
