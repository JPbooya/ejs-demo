import express from 'express';
const app = express();

// set the view engine 
app.set('view engine', 'ejs');

// defining a port
const PORT = 3002;

// define default route
app.get('/', (req,res) => {
  let user = {
    name: "Johncarlo",
    color: "blue",
    food: "pizza",
    grade: 2.5,
    age: 25,
    hobbies: ['gaming', 'gym', 'eating'],
    classes: ['sdev301', 'sdev305', 'eng335']
  }
  res.render('home', {user});
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
