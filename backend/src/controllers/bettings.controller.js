import bettingsModel from "../models/bettings.model.js"

export const createBettings = async(req, res)=>{
    try{
        console.log(req.files)
        const datos = JSON.parse(req.body.dataForm)
        const datosFormOne = JSON.parse(req.body.dataFormOne)
        const datosWithImages = datos.map((form, index)=>({
            ...form,
            betting_images: req.files
                .filter(file => file.fieldname === `images_${index}`)
                .map(file => file.filename)
        }))
        console.log(datosFormOne)
        console.log(datosWithImages)
        const newForms = await bettingsModel.createBettings(datosWithImages[0].betting_author_id, datosFormOne.category, datosWithImages)
        if(newForms){
            return res.json(newForms)
        }else{
            return res.json({message: "algo salio mal"})
        }
        
    }catch(error){
        return res.json({message: `Hubo un error: ${error}`})
    }

}

export const allBettingsPosts = async(req, res)=>{
    try{
        const allPosts = await bettingsModel.allBettingsPosts()
        return res.json(allPosts)

    }catch(error){
        return res.json({message: `Error: ${error}`})
    }

}