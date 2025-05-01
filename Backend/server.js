const express = require('express')
const app = express()
const path = require("node:path");
const indexRouter = require('./Routes/Index-route')

const PORT = process.env.PORT || 5000

app.set('Views', path.join(__dirname, 'Views'));
app.set('view engine', 'ejs');

app.use(express.urlencoded({extended: true}))
app.use('/', indexRouter)



app.listen(PORT, () => {
console.log ('hello there')
});

