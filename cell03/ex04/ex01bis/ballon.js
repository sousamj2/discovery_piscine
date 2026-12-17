const increase = () => {
    const balloon = $(".balloon");
    let width = parseFloat(balloon.css("width"));
    let color = balloon.css("background-color")

    if (color === "rgb(255, 0, 0)")
	color = "green";
    else if (color === "rgb(0, 128, 0)")
	color = "blue";
    else
	color = "red";
    
    width += 10;
    if (width > 420)
    {
	pop(balloon);
	return ;
    }
    balloon.css("width", width + "px");
    balloon.css("background-color", color);
}

const decrease = () => {
    const balloon = $(".balloon");
    let width = parseFloat(balloon.css("width"));
    let color = balloon.css("background-color")

    if (color === "rgb(255, 0, 0)")
	color = "blue";
    else if (color === "rgb(0, 0, 255)")
	color = "green";
    else
	color = "red";

    width -= 10;
    if (width < 200)
	width = 200;
    balloon.css("width", width + "px");
    balloon.css("background-color", color);
}

let clicked = false;

$("#genNew").on("click", () => {
    increase();
    clicked = true;
});

$("#genNew").on("mouseenter", () => {
    clicked = false;
});

$("#genNew").on("mouseleave", () => {
    if (!clicked)
        decrease();
});

const pop = (balloon) => {
    balloon.addClass("pop");

    setTimeout(() => {
	balloon.removeClass("pop");
	balloon.css("width", "200px");
    }, 200);
}
