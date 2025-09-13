const display = document.getElementById('display');

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate() {
    try {
        
        if (display.value.includes("/0")) {
            display.value = "You Idiot";
            return
        }
        
        if (display.value.includes("993*/994")) {
            display.value = "Мираходец"
            return
        }

        display.value = new Function("return " + display.value)();
    }
     catch(error) {
        display.value = "Error";
    }
}