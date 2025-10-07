


//iniciializamos con window.onload para que se espere que cargue toda la pagina antes de comenzar a operar.
//Esto no permite ejecutar nada hasta que no se cargue la pagina completamente.
window.onload=iniciar;
function iniciar(){
    let btnCalcular=document.getElementById("btnCalcular");
    btnCalcular.addEventListener("click", clickBTnCalcular);

}  
    function clickBTnCalcular(){//Esta funcion se ejecuta cuando hago click en el botón.
        let txtPeso=document.getElementById("txtPeso");
        let peso=txtPeso.value;

        let txtAltura=document.getElementById('txtAltura');
        let altura=txtAltura.value;

        let imc=peso/(altura*altura);
        let redondeo=Math.round(imc);

        let resultado=document.getElementById("resultadoIMC");
        
        if(resultado){
            resultado.innerHTML=`El resultado del IMC es: ${redondeo}`;
        }
        


    }
    
    















//En function iniciar:LLamamos al boton con el que vamos a calcular el boton calcular. ese clic va a disparar la funcion.
//con btncALCULAR LLAMAMOS AL ELMENTOSN DEL boton  y lo guardamos en una variable esta variable por coherencni
//normalmente se le pone el nom,bnre del id del elemento que señala

