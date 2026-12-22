import multer from "multer";
import { randomUUID } from "node:crypto";
import path from "node:path";

//here cb is nothing but callback function
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./public/temp")
    },
    filename: function (req, file, cb) {
      const uniqueName =
            randomUUID() + path.extname(file.originalname);

      cb(null, uniqueName)
    }
  })
  
export const upload = multer({ 
    storage, 
    limits: {
        fileSize: 10 * 1024 * 1024
    }
})