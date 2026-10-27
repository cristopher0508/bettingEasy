import multer from 'multer'
import fs from 'fs'
import path from 'path'

const storage = multer.diskStorage({
    destination: (re, file, cb)=>{
        const uploadPath = "uploads/photoProfile";

        fs.mkdirSync(uploadPath, {recursive:true})

        cb(null, uploadPath)
    },
    filename: (req, file, cb)=>{
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
        const ext = path.extname(file.originalname)
        cb(null, `${uniqueSuffix}${ext}`)
    }
})

const fileFilter = (req, file, cb)=>{
    const allowedTypes = /jpeg|jpg|png|webp/;
    const isValid = allowedTypes.test(path.extname(file.originalname).toLowerCase())
      && allowedTypes.test(file.mimetype);
    cb(isValid ? null : new Error("Solo se permiten imagenes d este tipo JPEG, JPG, PNG"), isValid)
}

const upload = multer({storage:storage, fileFilter}) 
export default upload