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

    //Generate all possible object orientations
    const orientations = getOrientations (
        objectWidth,
        objectHeight,
        objectDepth
    );
    console.log("Possible orientations:", orientations);

    //Find an orientation that fits
    const fittingOrientation =
    orientations.find(orientation =>
        fitInSpace(
            orientation,
            spaceWidth,
            spaceHeight,
            spaceDepth,
        )
    );
    console.log("Fitting orientation:", fittingOrientation);

    //Display calculation result
    if (fittingOrientation) {

        //Calculate remaining space
        const remainingWidth = spaceWidth -
        fittingOrientation[0];
        const remainingHeight = spaceHeight -
        fittingOrientation[1];
        const remainingDepth = spaceDepth -
        fittingOrientation[2];
        
        resultDisplay.innerHTML = `
        <p>The object fits!</p>
        <p>Orientation:
        ${fittingOrientation.join(" × ")}</p>
        <p>Remaining space: ${remainingWidth} × ${remainingHeight} × ${remainingDepth}
        ${unitSelect.value}</p>
        `;
    } else {
        resultDisplay.innerHTML = `
        <p>The object does not fit in the available space.</p>
        `;
    }
});

// GENERATE OBJECT ORIENTATIONS
function getOrientations(width, height, depth) {
    return [
        [width, height, depth],
        [width, depth, height],
        [height, width, depth],
        [height, depth, width],
        [depth, width, height],
        [depth, height, width]
    ];
}
// CHECK ONE ORIENTATION
function fitInSpace(orientation, spaceWidth, spaceHeight, spaceDepth) {
    return (
        orientation[0] <= spaceWidth &&
        orientation[1] <= spaceHeight &&
        orientation[2] <= spaceDepth
    );
}