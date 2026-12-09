const layout = document.querySelector(".box_container");
let n = 32;
let size = 320/n;
for(let j=0;j<n;j++){
    const boxes = document.createElement("div");
    boxes.classList.add("column_box");
    for(let i=0;i<n;i++){
        const one_box = document.createElement("div");
        one_box.classList.add("one_pixel");
        one_box.style.height = `${size}px`;
        one_box.style.width = `${size}px`;
        boxes.appendChild(one_box);
        one_box.addEventListener("mouseenter",()=>{
            one_box.style.backgroundColor = 'red';
        });
    }
    layout.appendChild(boxes);
}