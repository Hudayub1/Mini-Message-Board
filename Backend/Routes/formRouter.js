const {Router} = require('express');
const formRouter = Router();
const messages = require('../Models/db.js')


formRouter.get('/', (req,res) => {
  res.render('form');
});

formRouter.post('/', (req,res) => {
  const {user, text} = req.body;
  messages.push({user: user, text: text, added: new Date()});
  res.redirect("/")
});

module.exports = formRouter;
