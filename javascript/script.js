const theme_button = document.querySelector("#theme_toggle");

theme_button.addEventListener("click", function(){
    document.body.classList.toggle("dark_mode")
});


const mouse_sound = new Audio("audio/mouse_click.mp3");
 document.addEventListener("click", function(){
        mouse_sound.currentTime = 0;
        mouse_sound.play();
 });

/*
    Pseudo code for dark mode
    : essentially if they press the moon, it should go to dark mode, 
    if they press the sun, it should go to light mode
    Time now: .5 hours + html hours  = 2.5 hours
*/