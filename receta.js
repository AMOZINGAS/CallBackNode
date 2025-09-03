function cortarIngredientes(ingredientes, callback){

setTimeout(() => {
    
    console.log(`cortando... ${ingredientes}`);

    callback();
}, 3000);

}

function cocinar(action, callback){

    setTimeout(() => {
        
        console.log(`cocinado.. ${action}`);
        callback();
    }, 4000);


}

function servirPlato(servirPlato){

console.log(`El plato ${servirPlato} ya esta listo`);

}

function prepararReceta(plato, callback){

    console.log(`Comenzando a preparar ${plato}`);
    cortarIngredientes(`Vegetales`, () =>{

        cocinar(`salsear`, ()=>{

            cortarIngredientes(`pollo`, ()=>{

                cocinar(`freir`, ()=>{

                    cocinar(`mezclar todo`, ()=>{

                        servirPlato(plato);
                        callback();

                    })

                })

            })

        })

    })

}

prepararReceta(`Pollo frito`, ()=>{

    console.log('receta completada');

})