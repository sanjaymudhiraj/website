const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Static folders
app.use('/calculator', express.static(path.join(__dirname, 'calculator')));
// app.get("/",(req,res) => { 
//   res.sendFile()
// })
app.use('/text-to-speech', express.static(path.join(__dirname, 'text-to-speech')));
app.use('/drumstick',express.static(path.join(__dirname,'drumstick')));
app.use('/qr-generator',express.static(path.join(__dirname,'qr-generator')));
app.use('/todo-list',express.static(path.join(__dirname,'todo-list')));
app.use('/lightmode',express.static(path.join(__dirname,'lightmode')));
app.use('/shoe',express.static(path.join(__dirname,'shoe')));
app.use('/simon_game',express.static(path.join(__dirname,'simon_game')));
app.use('/weather_web',express.static(path.join(__dirname,'weather_web')));

app.use(express.static(path.join(__dirname, 'public')));

// Serve portfolio homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});


app.listen(PORT, () => {
  console.log(`🚀 Sanjay Portfolio running at http://localhost:${PORT}`);
});
