function showMessage(callback){

    setTimeout(() => {
       
        callback('Mensaje mostrado despues de 3 segundos')

    }, 3000);

}

const callback = (mensaje) => {console.log(mensaje)}

showMessage((mensaje) =>{

    console.log(`El resultado es ${mensaje}`);

});