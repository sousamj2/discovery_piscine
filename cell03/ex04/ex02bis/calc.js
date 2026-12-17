const leftText = $("#leftText");
const rightText =$("#rightText");
const tryme = $("#tryme");
const operation = $("#operations");

tryme.on("click", () => {
    scheduleAlert();
    const textlt = Number(leftText.val());
    const textrt = Number(rightText.val());
    const op = operation.val();
    if (leftText.val().trim() === "" ||
        rightText.val().trim() === "" ||
	! Number.isInteger(textlt) ||
	! Number.isInteger(textrt))
    {
	console.log("Error :(");
	alert("Error :(");
	scheduleAlert();
	return ;
    }

    let result;

    switch (op)
    {
	case "+":
	result = textlt + textrt;
	break;
	case "-":
	result = textlt - textrt;
	break;
	case "*":
	result = textlt * textrt;
	break;
	case "/":
	if (textrt === 0)
	{
	    console.log("It’s over 9000!");
	    alert("It’s over 9000!");
	    scheduleAlert();
	    return ;
	}
	result = Math.trunc(textlt / textrt);
	break;
	case "%":
	if (textrt === 0)
	{
	    console.log("It’s over 9000!");
	    alert("It’s over 9000!");
	    scheduleAlert();
	    return ;
	}
	result = textlt % textrt;
    }
    console.log(`Result: ${result}`);
    alert(`Result: ${result}`);
    scheduleAlert();
});

let alertTimer;

const scheduleAlert = () => {
    clearTimeout(alertTimer);

    alertTimer = setTimeout(() => {
        alert("Please, use me... :'(");

        // Restart the timer after pressing OK
        scheduleAlert();
    }, 30000);
};

// Start the timer
scheduleAlert();
