// first button green 
const button = document.getElementById("button1"); 
button.addEventListener("click", () => { 
    if(document.body.style.backgroundColor === "green") 
        {document.body.style.backgroundColor = "white"; 

    }
    else { 
        document.body.style.backgroundColor = "green"; 
    }
}
); 
// second button red
const buttons = document.getElementById("button2"); 
buttons.addEventListener("click", () => {
    if(document.body.style.backgroundColor === "red")
    {document.body.style.backgroundColor = "white"; 
    } 
    else { 
        document.body.style.backgroundColor = "red"; 
    }
}
); 
// thrid button blue 
const buton = document.getElementById("button3"); 
buton.addEventListener("click", () => {
    if(document.body.style.backgroundColor === "blue")
    {document.body.style.backgroundColor = "white"; 
    } 
    else { 
        document.body.style.backgroundColor = "blue"; 
    }
}
); 
// random button 
const butonn = document.getElementById("button4");

butonn.addEventListener("click", () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
});