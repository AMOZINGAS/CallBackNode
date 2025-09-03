function operate(x, y, operacion, callback){

let result;
switch(operacion){

case 'add':
    result = x+y;
    break;
case 'substract':
    result = x-y;
    break;
case 'multiply':
    result = x*y;
    break;
case 'divide':
    result = x/y;
    break;

}

callback(result);

}

operate(10, 5, 'multiply', (resultado) =>{

    console.log(`El resultado final es ${resultado}`);

});