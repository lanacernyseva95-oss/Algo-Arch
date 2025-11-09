let isDarkTheme = false
let btn_theme=document.querySelector(".theme-btn")
let body = document.querySelector("body")
btn_theme.addEventListener("click", function(){
    isDarkTheme = !isDarkTheme
    btn_theme.innerHTML= isDarkTheme ? `<img src="./src/icons8-луна-100.png" alt="">` : `<img src="./src/icons8-солнце-100.png" alt="">` 
    anime({
        targets: body,
        backgroundColor: isDarkTheme ? "#613D34" : "#ffffff",
        color: isDarkTheme ? "#ffffff" : "#000000",
        duration: 500,
        easing: "linear"
    })   
    anime({
        targets: ".title, .block, .main-btn",
        backgroundColor: isDarkTheme ? "#2E1D19" : "#FFF2DE",
        color: isDarkTheme ? "#ffffff" : "#000000",
        duration: 500,
        easing: "linear"
    })     
    anime({
        targets: ".menu-elements a",
        color: isDarkTheme ? "#ffffff" : "#000000",
        duration: 500,
        easing: "linear"
    })     
})