const express = require("express");
const {connectToMongoDB} = require("./connect");
const app = express();
const urlRoute = require('./routes/url');
const URL = require('./models/url');
const PORT = 8001;
const controllers = require("./controllers/url")

connectToMongoDB('mongodb://127.0.0.1:27017/short-url').then(() => console.log('MongoDb connected'));
app.use(express.json());



app.use("/url",urlRoute);

app.get("/:shortId",controllers.handleVisitHistory);

app.listen(8001 , () => console.log("Server started"));
