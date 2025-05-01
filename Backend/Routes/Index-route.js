const express = require('express');
const router = express.Router();

const messages = [
  {
    text: "Hello there!",
    user: "John",
    added: new Date()
  },
  {
    text: "Hi! I'm Jane.",
    user: "Jane",
    added: new Date()
  }
];


router.get('/', (req, res) => {
  res.render('index', {
    title: 'Mini Messageboard',
    messages: messages
  });
});

router.get('/new', (req,res) => {
  res.render('form');
});

router.post('/new', (req,res) => {
  const {user, text} = req.body;
  messages.push({user, text, added: new Date()});
  res.redirect("/")
})

module.exports = router