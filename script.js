// DARK MODE

var themeButton = document.getElementById("themeButton");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeButton.innerHTML = "☀️";
}

themeButton.onclick = function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeButton.innerHTML = "☀️";
        localStorage.setItem("theme","dark");
    }
    else{
        themeButton.innerHTML = "🌙";
        localStorage.setItem("theme","light");
    }

};


// PROJECT FILTER

var filterButtons = document.querySelectorAll(".filter");
var projects = document.querySelectorAll(".project-card");

filterButtons.forEach(function(button){

    button.onclick = function(){

        filterButtons.forEach(function(item){
            item.classList.remove("active");
        });

        button.classList.add("active");

        var category = button.getAttribute("data-filter");

        projects.forEach(function(project){

            if(category === "all" ||
               project.getAttribute("data-category") === category){

                project.classList.remove("hide");

            }
            else{

                project.classList.add("hide");

            }

        });

    };

});


// SKILL BAR ANIMATION

window.addEventListener("load",function(){

    var skills = document.querySelectorAll(".skill-level");

    skills.forEach(function(skill){

        skill.style.width = skill.getAttribute("data-width");

    });

});


// SCROLL PROGRESS AND TOP BUTTON

window.onscroll = function(){

    var scrollTop = document.documentElement.scrollTop;

    var pageHeight = document.documentElement.scrollHeight -
                     document.documentElement.clientHeight;

    var progress = 0;

    if(pageHeight > 0){
        progress = (scrollTop / pageHeight) * 100;
    }

    document.getElementById("progressBar").style.width =
        progress + "%";

    var topButton = document.getElementById("topButton");

    if(scrollTop > 200){
        topButton.style.display = "block";
    }
    else{
        topButton.style.display = "none";
    }

};


// BACK TO TOP

document.getElementById("topButton").onclick = function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};