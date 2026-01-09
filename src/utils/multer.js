const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ErrorResponse = require('../utils/errorRes')
const { error } = require('console');


// absolute path to public/profile-pics
const uploadDir = path.join(__dirname, '../../public/profile-pics');

// ensure folder exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); //  USE ABSOLUTE PATH
  },
  filename: (req, file, cb) => {
    cb(
      null,
      'user-' + Date.now() + path.extname(file.originalname)
    );
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new ErrorResponse('Only images are allowed'), false);
  }
};

module.exports = multer({
  storage,
  fileFilter
});
