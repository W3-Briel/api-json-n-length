const express = require("express")
const APP = express()
const PORT = 3000;

APP.use(express.json())

APP.get("/api/items/:tamanio", (req,res) => {
    let {tamanio} = req.params
    if (isNaN(Number(tamanio))) return res.status(401).json({error: 'lo rompiste'})
    
    let lista = []
    for(let i = 1; i<=tamanio; i++ ){
        lista.push({n: i})
    }

    res.status(200).json(lista)
})

APP.listen(PORT, (error)=> {
    if (error) return console.warn("no es posible escuchar el puerto: ",error)
    console.info("el servidor esta escuchando en el puerto: ",PORT)
})