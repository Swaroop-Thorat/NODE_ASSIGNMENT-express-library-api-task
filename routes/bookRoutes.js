// Tasks 2, 3 and 4: write your code here
const express=require('express')
const router=express.Router()
const { books }=require('../data/books.js')

router.get('/',(req,res)=>{
    const author=req.query.author
    if(!author){
        res.status(200).json(books)
    }
    else{
        const book=books.find((b)=>b.author.toLowerCase()===author.toLowerCase())
        if(!book){
            return res.status(404).json({"error":"Book Not Found"})
        }

        return res.status(200).json(book)
    }
})

router.get('/:id',(req,res)=>{
    const id=parseInt(req.params.id)
    const book=books.find((b)=>b.id===id)

    if(!book){
        return res.status(404).json({ "message": "Book not found" });
    }
    res.status(200).json(book)
})

module.exports = router