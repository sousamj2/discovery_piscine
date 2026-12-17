const leftText = document.getElementById("leftText");
const rightText = document.getElementById("rightText");
const tryme = document.getElementById("tryme");
const operation = document.getElementById("operations");

tryme.addEventListener("click", () => {
    scheduleAlert();
    const textlt = Number(leftText.value);
    const textrt = Number(rightText.value);
    const op = operation.value;
    if (leftText.value.trim() === "" ||
        rightText.value.trim() === "" ||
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
    // output.textContent = result;
    // output.textContent = result;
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
