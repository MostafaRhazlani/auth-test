import express from "express";
import Database from "./connection/db.connect";

const app = express();

Database.connect();

app.listen(3000, () => {
    console.log('server is runging at;', 3000);
    
})