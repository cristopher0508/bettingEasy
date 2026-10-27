import multer from 'multer'
import fs from 'fs'
import path from 'path'

const productsDir = 'uploads/imagesposts'

if(!fs.existsSync(productsDir)){
    fs.mkdirSync(productsDir, {recursive:true})
}

const storage = multer.diskStorage({
    destination: (req, file, cb)=>cb(null, productsDir),
    filename: (req, file, cb)=>{
        const ext = path.extname(file.originalname);
        const uniqueName = `bettingImages-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
        cb(null, uniqueName);
    } 
});

const fileFilter = (req, file, cb)=>{
    const allowedTypes = /jpeg|jpg|png|webp/;
    const isValid = allowedTypes.test(path.extname(file.originalname).toLowerCase())
      && allowedTypes.test(file.mimetype);
    cb(isValid ? null : new Error("Solo se permiten imagenes d este tipo JPEG, JPG, PNG"), isValid)
}

export const uploadImages = multer({
    storage:storage,
    fileFilter,
    limits: {fileSize: 5 * 1024 * 1024}
})