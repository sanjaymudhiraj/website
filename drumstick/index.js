
var n=document.querySelectorAll(".drum").length;
for( var i=0;i<n;i++){

document.querySelectorAll("button")[i] .addEventListener("click",handleClick);
}

function handleClick(){ 
var bus=this.innerHTML;
makeSound(bus);
btnanimation(bus);
};

document.addEventListener("keypress",function(Event){
    makeSound(Event.key);
    btnanimation(Event.key);
});



switch(bus.toLowerCase()){
    case "w":
        var tom1=new Audio("sounds/tom-1.mp3");
        tom1.play();
        break;
        case "a":
            var tom2=new Audio("sounds/tom-2.mp3");
            tom2.play();
        break;
        case "s":
            var tom3=new Audio("sounds/tom-3.mp3");
            tom3.play();
        break;
        case "d":
            var tom4=new Audio("sounds/tom-4.mp3");
            tom4.play();
        break;
        case "j":
            var crash=new Audio("sounds/crash.mp3");
            crash.play();
        break;
        case "k":
            var snare=new Audio("sounds/snare.mp3");
            snare.play();
        break;
        case "l":
            var kick=new Audio("sounds/kick.mp3");
            kick.play();
        break;
        default:alert("wrong button entered");

}




function makeSound(key){
    switch(key.toLowerCase()){
        case "w":
            var tom1=new Audio("sounds/tom-1.mp3");
            tom1.play();
            break;
            case "a":
                var tom2=new Audio("sounds/tom-2.mp3");
                tom2.play();
            break;
            case "s":
                var tom3=new Audio("sounds/tom-3.mp3");
                tom3.play();
            break;
            case "d":
                var tom4=new Audio("sounds/tom-4.mp3");
                tom4.play();
            break;
            case "j":
                var crash=new Audio("sounds/crash.mp3");
                crash.play();
            break;
            case "k":
                var snare=new Audio("sounds/snare.mp3");
                snare.play();
            break;
            case "l":
                var kick=new Audio("sounds/kick.mp3");
                kick.play();
            break;
            default:alert("wrong key  entered");
    
    }

}

function btnanimation(currentKey){
    var ss=document.querySelector("."+currentKey);
    ss.classList.add("pressed");
    setTimeout(function(){ss.classList.remove("pressed")},200);

}