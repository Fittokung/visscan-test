const express = require('express');
const app = express();

// 🚩 VULNERABLE: Hardcoded Secret (VisScan should detect this)
const AWS_ACCESS_KEY = "AKIAIMNO789ABCDEF123";
const DB_PASSWORD = "super-secret-password-123";

app.get('/', (req, res) => {
  res.send('Hello VisScan! System is running.');
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});