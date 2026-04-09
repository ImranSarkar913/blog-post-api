const express = require('express');
const apps = express();

apps.get("/user/:id" , (req , res)=>{
    const userId = req.params.id;
    const filter = req.query.filter;

    if(userId !=='1'){
        return res.status(404).send(`Blog post with ID:${userId} not found`);
    }

    res.status(200).send(`User ID: ${userId} , Filter: ${filter}`);
});

apps.listen(3000, () => {
    console.log('Server 2 is running..');
});