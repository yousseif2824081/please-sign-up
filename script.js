const nameInput = document.getElementById("fullname");
const wrongKeysMap = {
    'a': 'z', 'A':'Z', 'b':'q', 'B':'Q', 'c':'x', 'C':'X', 'd':'p', 'D':'P', 'e':'m', 'E':'M', 'f':'w', 'F':'W', 'g':'k', 'G':'K', 'h':'v', 'H':'V', 'i':'b', 'I':'B', 'j':'n', 'J':'N', 'k':'c', 'K':'C', 'l':'r', 'L':'R', 'm':'t', 'M':'T', 'n':'y', 'N':'Y', 'o':'l', 'O':'L', 'p':'f', 'P':'F', 'q':'a', 'Q':'A', 'r':'s', 'R':'S', 's':'d', 'S':'D', 't':'g', 'T':'G', 'u':'j', 'U':'J', 'v':'h', 'V':'H', 'w':'e', 'W':'E', 'x':'o', 'X':'O', 'y':'u', 'Y':'U', 'z':'i', 'Z':'I', ' ':'358924'
};
const phoneSlider = document.getElementById("phone-slider");
const phoneDisplay = document.getElementById("phone-display");
const minusButton = document.getElementById("minus-button");
const plusButton = document.getElementById("plus-button");
const binaryAgeInput = document.getElementById("binary-age");
const passwordInput = document.getElementById("password");
const checkPasswordButton = document.getElementById("check-password-button");
const passwordMessage = document.getElementById("password-message");
const buttonTexts = [
    "Check",
    "Are you sure?",
    "Really sure?",
    "Think again",
    "Last chance",
    "Check"
]
const submitButton = document.getElementById("submit-button");
const submitMessage = document.getElementById("submit-message");

let clickCount = 0;

nameInput.addEventListener("keydown", function(event) {
    if(event.key === "Backspace"){
        return;
    }

    event.preventDefault();

    if(wrongKeysMap[event.key]){
        nameInput.value += wrongKeysMap[event.key];
    }
});

function updatePhoneDisplay(val){
    phoneDisplay.textContent = String(val).padStart(12, '0');
}

phoneSlider.addEventListener("click", function() {
    updatePhoneDisplay(phoneSlider.value);
});

minusButton.addEventListener("click", function(){
    let current = Number(phoneSlider.value);
    if (current > 0){
        phoneSlider.value = current - 1;
        updatePhoneDisplay(phoneSlider.value);
    }
})

plusButton.addEventListener("click", function(){
    let current = Number(phoneSlider.value);
    if (current < 999999999999){
        phoneSlider.value = current + 1;
        updatePhoneDisplay(phoneSlider.value);
    }
})

binaryAgeInput.addEventListener("keydown", function(event){
    const allowedKeys = ["0", "1", "Backspace", "ArrowLeft", "ArrowRight"];

    if (!allowedKeys.includes(event.key)){
        event.preventDefault();
    }
});

passwordInput.addEventListener("input", function(){
    clickCount = 0;
    checkPasswordButton.textContent = buttonTexts[0];
    passwordMessage.textContent = "";
});

checkPasswordButton.addEventListener("click", function(){
    clickCount++;

    if (clickCount < 5){
        checkPasswordButton.textContent = buttonTexts[clickCount];
        return;
    }

    clickCount = 0;
    checkPasswordButton.textContent = buttonTexts[0];
    validatePassword();
});

function validatePassword(){
    const val = passwordInput.value;
    const uniqueChars = new Set(val);
    const upperCount = (val.match(/[A-Z]/g) || []).length;
    const lowerCount = (val.match(/[a-z]/g) || []).length;
    const numberCount = (val.match(/[0-9]/g) || []).length;
    const symbolCount = (val.match(/[^A-Za-z0-9]/g) || []).length;

    if (uniqueChars.size !== val.length){
        passwordMessage.textContent = "Duplicated characters detected!"
        passwordMessage.style.color = "#ef4444";
        return;
    }

    if (upperCount === 5 && lowerCount === 5 && numberCount === 5 && symbolCount === 5){
        passwordMessage.textContent = "Your password is accepted!"
        passwordMessage.style.color = "#10b981";
    }
    else{
        passwordMessage.textContent = "Your password doesn't meet the requirements!"
        passwordMessage.style.color = "#ef4444";
    }
}

function areAllFieldsFilled(){
    const isNameFilled = nameInput.value.trim() !== "";
    const isPhoneFilled = Number(phoneSlider.value) > 0;
    const isAgeFilled = binaryAgeInput.value.trim() !== "";
    const isPaswwordFilled = passwordInput.value.trim() !== "";

    return isNameFilled && isPhoneFilled && isAgeFilled && isPaswwordFilled;
}

submitButton.addEventListener("click", function(){
    if(!areAllFieldsFilled()){
        submitMessage.textContent = "Error: please fill all the fields first"
        submitMessage.style.color = "#ef4444";
    }
});

submitButton.addEventListener("mouseover", function(){
    if (areAllFieldsFilled() === true){
        const maxX = window.innerWidth - 180;
        const maxY = window.innerHeight - 60;
        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        submitMessage.textContent = "";
        submitButton.style.position = "fixed";
        submitButton.style.width = "150px"

        submitButton.style.left = randomX + "px";
        submitButton.style.top = randomY + "px";
    }
});