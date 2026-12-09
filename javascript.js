const layout = document.querySelector(".box_container");
const clearButton = document.querySelector(".clearColorButton");
const slider = document.getElementById("myRange");
const value = document.querySelector(".value");
const setCanvas = document.querySelector(".set_canvas");
const setCanvasColor = document.querySelector(".color_controls input");

value.innerHTML = slider.value;

//ask later why is this happening that is function() works but ()=>{} does not 
slider.addEventListener("input",function(){
    value.textContent = this.value;
})

let block_number = +(slider.value);

let size = 480/block_number;
for(let j=0;j<block_number;j++){
    const boxes = document.createElement("div");
    boxes.classList.add("column_box");
    for(let i=0;i<block_number;i++){
        const one_box = document.createElement("div");
        one_box.classList.add("one_pixel");
        one_box.style.height = `${size}px`;
        one_box.style.width = `${size}px`;
        boxes.appendChild(one_box);
        one_box.addEventListener("mouseenter",()=>{
            one_box.style.backgroundColor = setCanvasColor.value;
        });
    }
    layout.appendChild(boxes);
}

setCanvas.addEventListener("click",function(){
    window.location.reload();
})

clearButton.addEventListener("click",function(){
    window.location.reload();
})

