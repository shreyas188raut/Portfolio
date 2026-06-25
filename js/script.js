const texts = [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "React.js Developer",
    "REST API Developer"
];

let index = 0;

setInterval(() => {
    document.getElementById("typing").innerText =
        texts[index];

    index++;

    if(index >= texts.length){
        index = 0;
    }

}, 2000);