'use strict';

const layout = document.getElementById("layout");
const input = document.getElementById("numberInput");
const seven = document.getElementById("seven");
const hTwo = document.getElementById("view");
const buttons = document.getElementsByTagName("button")

function domView(hTwo, input, layout){
    let marginInput = (visualViewport.width-input.clientWidth);
    let marginLayout = (visualViewport.width-layout.clientWidth);

    input.style.marginLeft = marginInput/2+'px';
    layout.style.marginLeft = marginLayout/2+'px';


    hTwo.innerText = `viewport width:${visualViewport.width}
    ,space left:${marginLayout},
    layout width:${layout.clientWidth}`;
}

window.onload = ()=>{

    domView(hTwo, input,layout);
    window.onresize = ()=>{domView(hTwo, input, layout);}

    for (let button of buttons){
        button.addEventListener('click',()=>{
            buttonHandler(button);
            //console.log(button.innerText.startsWith('x'))
            })
        
    }
    
}

function verifyInput(e){
    let val = e.value;
    console.log
    if (Number(val)){
        e.style.backgroundColor='black';
    } else {
        e.style.backgroundColor='red';
        
    }
}

let dispValue = [];

function buttonHandler(e){
    if (e.innerText==='clear'){
        input.value = 0;
        dispValue = [];

    } else if(e.innerText==='='){
        input.value = eval(input.value);
        dispValue = [];

    } else if(e.innerText==='x'){
        dispValue.push('*');
        input.value = dispValue.join('');

    } else if(e.innerText==='undo'){
        dispValue.pop();
        input.value = dispValue.join('');

    } else if(e.innerText==='%'){
        let val = dispValue.join('')/100;
        dispValue=[];
        dispValue.push(val);
        
        input.value = val;

    } else if(e.innerText.startsWith('x')){
        if (dispValue.length==0){
            input.value=0
        } else {
            dispValue.push('**2');
            input.value = dispValue.join('');
        }
        
    } else if(e.innerText.startsWith('r')){
        if (dispValue.length==0){
            input.value=0
        } else {
            dispValue.push('**0.5');
            input.value = dispValue.join('');
        }
    } else {
        dispValue.push(e.innerText);
    
        input.value = dispValue.join('');
    }
    
    
}