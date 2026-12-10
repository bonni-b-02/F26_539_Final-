const themeButton = document.querySelector("#theme_toggle");
/*
    Pseudo code: essentially if they press the moon, it should go to dark mode, 
    if they press the sun, it should go to light mode
    Light to dark mode is a pretty simple implementation, so this only took me about 
    30 minutes to do
    Time now: .5 hours + html hours  = 2.5 hours
*/
themeButton.addEventListener("click", function(){
    document.body.classList.toggle("dark_mode")
});


const mouseSound = new Audio("audio/mouse_click.mp3");
 document.addEventListener("click", function(){
        mouseSound.currentTime = 0;
        mouseSound.play();
 });
