require('dotenv').config({ path: __dirname + '/.env' });
const express = require('express');
const mongoose = require('mongoose');
const StuffRouter = require('./routes/stuffRoute');
const userRouter = require('./routes/userRoute');
const path = require('path');
const app = express();

app.use(express.json());


app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});


app.use('/api/stuff' , StuffRouter);
 app.use('/api/auth', userRouter);
 app.use('/images', express.static(path.join(__dirname, 'images')));

console.log('DB URL:', process.env.MONGOOSEDB_URL);

 // connection a db thing
mongoose.connect(process.env.MONGOOSEDB_URL)
.then(() => console.log('✅ Connexion à MongoDB réussie !'))
.catch((error) => console.error('❌ Connexion à MongoDB échouée !', error));


module.exports = app;