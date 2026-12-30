// Tasks 1, 3, 4, 5 and 6: write your code here
const express=require('express')
const path=require('path')

const app=express()
app.use(express.json())

const bookRoutes=require('./routes/bookRoutes')
const logger=require('./middleware/logger')

app.use(logger)
app.use(express.static(path.join(__dirname, 'public')))

app.get('/',(req,res)=>{
    res.send("Welcome to the Book Server");
})

app.use('/books',bookRoutes)

app.listen(3000,()=>{
    console.log("Server Running...");
})
