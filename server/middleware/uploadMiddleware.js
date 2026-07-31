import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Check karein ke 'uploads' folder mojood hai ya nahi, agar nahi toh create kar de
const uploadDir = 'uploads/';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true }); // <-- Yeh fix kar diya (existsSync ki jagah mkdirSync)
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

export const upload = multer({ storage: storage });