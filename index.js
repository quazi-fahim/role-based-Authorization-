require('dotenv');
const express=require("express")
// const cors=require("cors")
const errorhandler=require('./src/middleware/errorhandler')
const connectDB=require('./db')
const authRoute=require('./src/Routes/auth.route');
const brand=require('./src/Routes/brand.route');
const category=require('./src/Routes/category.route')
const user=require('./src/Routes/user.route')
const product=require('./src/Routes/product.routes')
connectDB()
const app=express()

app.use(express.json())
app.use("/api/auth",authRoute)
app.use("/api/user",user)
app.use("/api/brand",brand)
app.use("/api/category",category)
app.use("/api/product",product)

app.use(errorhandler)
const PORT=process.env.PORT||5000
app.listen(PORT,()=>console.log(`Server is running on port${PORT}`))
