require('dotenv').config(); // โหลดค่าจากไฟล์ .env เข้าสู่ process.env
const express = require('express');
const app = express();

// ✅ FIXED: ดึงค่าจาก Environment Variables
const AWS_ACCESS_KEY = process.env.AWS_ACCESS_KEY;
const DB_PASSWORD = process.env.DB_PASSWORD;

app.get('/', (req, res) => {
  // ตรวจสอบเบื้องต้นว่าค่ามาไหม (ห้าม log password จริงใน production นะครับ)
  res.send('System is running safely with environment variables.');
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});