const express = require('express')
const app = express()
const path = require("node:path");
const indexRouter = require('./Routes/Index-route');
const formRouter = require('./Routes/formRouter');

app.set('Views', path.join(__dirname, 'Views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}))

app.use('/', indexRouter)
app.use('/new', formRouter)

app.use((err, req, res, next) => {
  console.error("Error caught:", err.name, "-", err.message);
  res.status(err.statusCode || 500).send(err.message || "Internal Server Error");
});


const PORT = 5000
app.listen(PORT, () => {
console.log (`server at: http://localhost:${PORT}`)
});

