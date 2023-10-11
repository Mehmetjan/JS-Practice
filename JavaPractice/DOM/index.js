//alert("Hello World");

// Code snippet from c:\Users\Mehme\OneDrive\Documents\html-css-course\JS Practice\practice.js
// for (n>2;n<result.length;
//document.querySelector("body").innerHTML=(" this is body part written in js file");




document.getElementsByTagName("li")[1].innerHTML="United State";
document.querySelector("h2").style.color="red";
document.querySelector("h1").style.textAlign="center";
document.querySelector("h1").style.color="red";

document.querySelector(".playButton").addEventListener("click",playDice);

function playDice(){
var  random1=Math.floor(Math.random()*6)+1;
var randomImage = random1+".bmp";
var randomImgSource = "image/"+randomImage;
var img1 = document.querySelectorAll("img")[0];
img1.setAttribute("src", randomImgSource);

var  random2=Math.floor(Math.random()*6)+1;
var randomImage2 = random2+".bmp";
var randomImgSource2 = "image/"+randomImage2;
var img2 = document.querySelectorAll("img")[1];
img2.setAttribute("src", randomImgSource2);


if(random1>random2){
    document.querySelector("h1").innerHTML="Player one wins";

}else{
    document.querySelector("h1").innerHTML="Player two wins";

}
}


document.querySelector(".musicButton").addEventListener("click",playMusic);
function playMusic(){
   var music= new Audio("music/only.mp3");
   music.play();
}













