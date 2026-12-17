const increase = () => {
    const ballon = document.querySelector(".balloon");
    let width = parseFloat(getComputedStyle(ballon).width);
    let color = getComputedStyle(ballon).backgroundColor;

    if (color === "rgb(255, 0, 0)")
	color = "green";
    else if (color === "rgb(0, 128, 0)")
	color = "blue";
    else
	color = "red";
    
    width += 10;
    if (width > 420)
    {
	pop(ballon);
	return ;
    }
    ballon.style.width = width + "px";
    ballon.style.backgroundColor = color;
}

const decrease = () => {
    const ballon = document.querySelector(".balloon");
    let width = parseFloat(getComputedStyle(ballon).width);
    let color = getComputedStyle(ballon).backgroundColor;

    if (color === "rgb(255, 0, 0)")
	color = "blue";
    else if (color === "rgb(0, 0, 255)")
	color = "green";
    else
	color = "red";

    width -= 10;
    if (width < 200)
	width = 200;
    ballon.style.width = width + "px"
    ballon.style.backgroundColor = color;
}

let clicked = false;

genNew.addEventListener("click", () => {
    increase();
    clicked = true;
});

genNew.addEventListener("mouseenter", () => {
    clicked = false;
});

genNew.addEventListener("mouseleave", () => {
    if (!clicked)
        decrease();
});

const pop = (ballon) => {
    ballon.classList.add("pop");

    setTimeout(() => {
        ballon.classList.remove("pop");
        ballon.style.width = 200 + "px";
    }, 200);
}
