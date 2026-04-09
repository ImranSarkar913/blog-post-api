const express = require('express');
const app = express();

app.use(express.json());

const userRouter = require("./express");
app.use("/express", userRouter);

app.listen(3000, () => {
    console.log('Server is running..');
});
