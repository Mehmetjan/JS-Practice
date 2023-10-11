
$(document).ready(function(){
    $("button").css("background-color", "red");
});   // jQuery is loaded and ready to use

//below are the jQuery methods

$("h2").text("Hello World");// change the text of the h2 tag

$("h2").attr("class","header2");// assign a attribute 
$(".header2").html("<em>Hello World</em>");// use attibute to change the text of the h2 tag

$(".header2").css("background-color","yellow");// change the background color of the h2 tag
$("a").attr("href","http://www.google.com");// change the href of the a tag

// below is adding event listner using old style ( to five separate buttons)
  for(var i=0; i<6; i++){
    document.querySelectorAll("button")[i].addEventListener("click",function(){
        document.querySelector("h1").style.color="yellow";
});
}
 

// below code is adding event listner using jQuery

    $("button").click(function(){
        $("h1").css("color","purple");
    });


// below is add keypress event listner using jQuery

$(document).keypress(function(event){
  // console.log(event.key);
  $("h1").text(event.key);
});
// below is moserhover event listner using jQuery

$("h1").on("mouseover",function(){
    $("h1").css("color","red");
});

// below is add a button

$("h1").before("<button class='btn'>New Button with JQuery</button>"); 
$(".btn").css("background-color","green");

// below is add a button

$("h1").after("<button class='btn2'>New Button with JQuery</button>"); 
$(".btn2").css("background-color","green");

// below is add a button

$("h1").prepend("<button class='btn3'>New Button with JQuery</button>"); 
$(".btn3").css("background-color","green");
