require('dotenv').config({ path: '../.env' })
const express = require('express')
const path = require('path')
const app = express()
const connectDb = require('./config/db')
const userroutes = require('./routes/user_routes')
const postRoutes = require('./routes/user_post_routes')
const ErrorResponse = require('./utils/errorRes')


connectDb();
app.use(express.json())
app.use(
  '/profile-pics',
  express.static(path.join(__dirname, '../public/profile-pics'))
);
app.use(
  "/post-images",
  express.static(path.join(__dirname, "../public/post-images"))
);

app.use("/api/posts", postRoutes);

app.use('/api/users',userroutes);
app.get('/',(req,res)=>{
     res.send('api is running');
    
})

app.use((err,req,res,next)=>{
  let error = {...err};
  error.message =err.message

  const statusCode =err.statusCode || 500

  res.status(statusCode).json({
    success:false,
    message:error.message || "server error"
  })
})


module.exports = app;

