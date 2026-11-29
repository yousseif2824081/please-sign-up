const nameInput = document.getElementById("fullname");
const wrongKeysMap = {
    'a': 'z', 'A':'Z', 'b':'q', 'B':'Q', 'c':'x', 'C':'X', 'd':'p', 'D':'P', 'e':'m', 'E':'M', 'f':'w', 'F':'W', 'g':'k', 'G':'K', 'h':'v', 'H':'V', 'i':'b', 'I':'B', 'j':'n', 'J':'N', 'k':'c', 'K':'C', 'l':'r', 'L':'R', 'm':'t', 'M':'T', 'n':'y', 'N':'Y', 'o':'l', 'O':'L', 'p':'f', 'P':'F', 'q':'a', 'Q':'A', 'r':'s', 'R':'S', 's':'d', 'S':'D', 't':'g', 'T':'G', 'u':'j', 'U':'J', 'v':'h', 'V':'H', 'w':'e', 'W':'E', 'x':'o', 'X':'O', 'y':'u', 'Y':'U', 'z':'i', 'Z':'I', ' ':'358924'
};
const phoneSlider = document.getElementById("phone-slider");
const phoneDisplay = document.getElementById("phone-display");
const minusButton = document.getElementById("minus-button");
const plusButton = document.getElementById("plus-button");
const binaryAgeInput = document.getElementById("binary-age");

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