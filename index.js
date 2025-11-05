const myElements = document.querySelectorAll(".drum");

// querySelectorAll returns a NodeList — we must add an event listener to
// each element. NodeList itself doesn't have addEventListener.
//myElements.forEach(function (el) {
//    el.addEventListener("click", function () {
//        alert("I got clicked");
//    });
//});//

const noElements = document.querySelectorAll(".drum").length;
for (let i = 0; i < noElements; i++) {
    myElements[i].addEventListener("click", function () {
        let buttonInnerHTML = this.innerHTML;

        switch (buttonInnerHTML) {
            case "w":
                let tom1 = new Audio("sounds/tom-1.mp3");
                tom1.play();
                break;

            case "a":
                let tom2 = new Audio("sounds/tom-2.mp3");
                tom2.play();
                break;

            case "s":
                let tom3 = new Audio("sounds/tom-3.mp3");
                tom3.play();
                break;


            case "d":
                let tom4 = new Audio("sounds/tom-4.mp3");
                tom4.play();
                break;


            case "j":
                let snare = new Audio("sounds/snare.mp3");
                snare.play();
                break;

            case "k":
                let kick = new Audio("sounds/kick-bass.mp3");
                kick.play();
                break;

            case "l":
                let crash = new Audio("sounds/crash.mp3");
                crash.play();
                break;

            default: console.log(buttonInnerHTML);
        }
    });
}


// let tomdrum = new Audio('sounds.mp3');
// tomdrum.play();