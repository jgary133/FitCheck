//Object dimensions
const objectWidthInput =
document.getElementById("object-width");
const objectHeightInput =
document.getElementById("object-height");
const objectDepthInput =
document.getElementById("object-depth");

//Available space dimensions
const spaceWidthInput =
document.getElementById("space-width");
const spaceHeightInput =
document.getElementById("space-height");
const spaceDepthInput =
document.getElementById("space-depth");

//Calculator controls
const unitSelect =
document.getElementById("unit-select");
const checkButton =
document.getElementById("check-button");

//Result area
const resultDisplay =
document.getElementById("result");

// READ INPUT VALUES
checkButton.addEventListener("click", function()
{
    //Validate input fields
    const inputs = [
        objectWidthInput,
        objectHeightInput,
        objectDepthInput,
        spaceWidthInput,
        spaceHeightInput,
        spaceDepthInput,
    ];
    for(const input of inputs) {
        if (input.value.trim() === "" ||
    !Number.isFinite(Number(input.value)) ||
    Number(input.value) <= 0) {
        resultDisplay.innerHTML = "<p>Please enter valid positive dimensions in all fields.</p>";
        return;
        }
    }

    //Get object dimensions
    const objectWidth =
    Number(objectWidthInput.value);
    const objectHeight =
    Number(objectHeightInput.value);
    const objectDepth =
    Number(objectDepthInput.value);

    //Get available space dimensions
    const spaceWidth =
    Number(spaceWidthInput.value);
    const spaceHeight =
    Number(spaceHeightInput.value);
    const spaceDepth =
    Number(spaceDepthInput.value);

    console.log("Object dimensions:", objectWidth, objectHeight, objectDepth);
    console.log("Available space:", spaceWidth, spaceHeight, spaceDepth);
});