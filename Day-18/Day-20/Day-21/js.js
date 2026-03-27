// DOM = Document Object Model

document.getElementById("header").textContent = "This is header";
document.getElementById("header1").innerHTML = "<p>This is paragraph text</p>";
document.getElementsByClassName("heroClass")[0].innerHTML = "<p>This is paragraph text</p>";

let data =document.getElementsByTagName("span");

for (let i= 0; i < data.length; i++){
data[i].innerHTML = "Hello"
}

// document.getElementById("text").style.color = "red";
// document.getElementById("text").style.fontSize = "24px";
// document.getElementById("text").style.fontWeight = "bold";
// document.getElementById("text").style.fontStyle = "italic";

Object.assign(document.getElementsByClassName("text")[0].style,{
color:"green",
fontSize: "25px",
fontWeight: "bold",
fontStyle: "italic"
});

Object.assign(document.getElementById("myBtn"),{
href: "https://www.facebook.com/&quot;,
target: "_blank"
})



const Btn = document.getElementById("btn");
const Message = document.getElementById("message");


Btn.addEventListener("mouseover", function (){
Message.textContent= "This is hovered message"
});

Btn.addEventListener("click", ()=>{
Message.textContent= "This is clicked message"
});
Btn.addEventListener("mouseout", ()=>{
Message.textContent= " "
});