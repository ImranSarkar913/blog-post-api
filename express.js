const express = require('express');
const Joi = require('joi');
const router = express.Router();

let currentId = 1;

class User{
    constructor({title , content , author}){
        this.id = currentId;
        this.title = title;
        this.content = content;
        this.author = author;
        this.createdAt = new Date().toISOString();
    }
}

router.get("/express/:id" , (req , res)=>{
    const userId = req.params.id;
    const filter = req.query.filter;

    if(userId !=='1'){
        return res.status(404).send(`Blog post with ID:${userId} not found`);
    }

    res.status(200).send(`User ID: ${userId} , Filter: ${filter}`);
});


router.post("/express" , (req , res)=>{

    const users = new User(req.body)

    res.status(201).json({
        message: "Blog post created successfully",
        user: users
    })
})


const userSchema = Joi.object({
    title: Joi.string().min(3).required(),
    content: Joi.string().min(10).required(),
    author: Joi.string().required()
})

// router.post("/express/v2" , (req , res)=>{

//     const {error} = userSchema.validate(req.body);
//     if(error){
//         res.status(400).json({error: error.details})
//     }
    

//     res.status(201).json({
//         message: "Blog post created successfully",
//         user: users
//     })
// })

router.post("/v2", (req, res) => {

    const { error } = userSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ error: error.details });
    }

    const user = new User(req.body);

    res.status(201).json({
        message: "Blog post created successfully",
        post: user
    });
});

module.exports = router;

//req.body.title, req.body.content, req.body.author
