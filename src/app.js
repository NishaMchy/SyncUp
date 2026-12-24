const express = require("express");
const app=express();

app.get(()=>{
    console.log("")
})
app.listen(3000,()=>{
    console.log("Server is running properly");
});